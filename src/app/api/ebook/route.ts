import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const CAMPOS = {
  nome: 'Nome completo',
  email: 'E-mail',
  telefone: 'Telefone',
  rua: 'Rua',
  numero: 'Número',
  complemento: 'Complemento',
  bairro: 'Bairro',
  cep: 'CEP',
  cidade: 'Cidade',
  uf: 'UF',
} as const;

type Campo = keyof typeof CAMPOS;

const escapeHtml = (texto: string) =>
  texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Dados inválidos' }, { status: 400 });
  }

  const campos = Object.keys(CAMPOS) as Campo[];
  const dados = {} as Record<Campo, string>;
  for (const campo of campos) {
    const valor = body[campo];
    dados[campo] = typeof valor === 'string' ? valor.trim().slice(0, 200) : '';
    if (!dados[campo] && campo !== 'complemento') {
      return NextResponse.json({ error: `Preencha o campo ${CAMPOS[campo]}` }, { status: 400 });
    }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) {
    return NextResponse.json({ error: 'E-mail inválido' }, { status: 400 });
  }

  const login = process.env.BREVO_SMTP_LOGIN;
  const chave = process.env.BREVO_SMTP_KEY;
  const remetente = process.env.BREVO_SENDER_EMAIL;
  if (!login || !chave || !remetente) {
    console.error('Configure BREVO_SMTP_LOGIN, BREVO_SMTP_KEY e BREVO_SENDER_EMAIL');
    return NextResponse.json({ error: 'Envio indisponível' }, { status: 500 });
  }

  const linhas = campos
    .map((campo) => `<p><strong>${CAMPOS[campo]}:</strong> ${escapeHtml(dados[campo] || '-')}</p>`)
    .join('');

  try {
    const transporte = nodemailer.createTransport({
      host: 'smtp-relay.brevo.com',
      port: 587,
      requireTLS: true,
      auth: { user: login, pass: chave },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
    });
    await transporte.sendMail({
      from: { name: 'Site Baterias Real', address: remetente },
      to: process.env.EBOOK_DESTINO_EMAIL || 'comercial@bateriasreal.com.br',
      replyTo: { name: dados.nome, address: dados.email },
      subject: 'Nova solicitação de e-book',
      html: `<html><body><h2>Nova solicitação de e-book</h2>${linhas}<p>Entre em contato com o solicitante. Ao responder este e-mail, a resposta vai direto para ele.</p></body></html>`,
    });
  } catch (error) {
    console.error('Erro ao enviar pelo Brevo:', error);
    return NextResponse.json({ error: 'Erro ao enviar solicitação' }, { status: 502 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
