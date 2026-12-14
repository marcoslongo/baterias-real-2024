'use client'
import { ReactNode, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { FiX } from "react-icons/fi";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";

const EMAIL_COMERCIAL = "comercial@bateriasreal.com.br";

type Inputs = {
  nome: string;
  email: string;
  telefone: string;
  cep: string;
  rua: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
};

const UFS = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");

const campos: { nome: Exclude<keyof Inputs, "uf">; label: string; tipo?: string; autoComplete?: string; classe: string }[] = [
  { nome: "nome", label: "Nome completo", autoComplete: "name", classe: "col-span-6" },
  { nome: "email", label: "E-mail", tipo: "email", autoComplete: "email", classe: "col-span-6 sm:col-span-3" },
  { nome: "telefone", label: "Telefone de contato", tipo: "tel", autoComplete: "tel", classe: "col-span-6 sm:col-span-3" },
  { nome: "rua", label: "Rua", autoComplete: "address-line1", classe: "col-span-4" },
  { nome: "numero", label: "Número", classe: "col-span-2" },
  { nome: "bairro", label: "Bairro", classe: "col-span-6 sm:col-span-3" },
  { nome: "complemento", label: "Complemento (opcional)", autoComplete: "address-line2", classe: "col-span-6 sm:col-span-3" },
  { nome: "cep", label: "CEP", autoComplete: "postal-code", classe: "col-span-6 sm:col-span-2" },
  { nome: "cidade", label: "Cidade", autoComplete: "address-level2", classe: "col-span-4 sm:col-span-3" },
];

const mascaraCep = (valor: string) =>
  valor.replace(/\D/g, "").slice(0, 8).replace(/^(\d{5})(\d)/, "$1-$2");

const mascaraTelefone = (valor: string) => {
  let n = valor.replace(/\D/g, "");
  // Remove o +55 do preenchimento automático sem confundir com o DDD 55
  if (valor.trim().startsWith("+55") || /^55(\d{11,}|[^9]\d{9})$/.test(n)) n = n.slice(2);
  n = n.slice(0, 11);
  if (n.length <= 2) return n;
  const corte = n.length > 10 ? 7 : 6;
  return `(${n.slice(0, 2)}) ${n.slice(2, corte)}${n.length > corte ? `-${n.slice(corte)}` : ""}`;
};

const mascaras: Partial<Record<keyof Inputs, (valor: string) => string>> = {
  cep: mascaraCep,
  telefone: mascaraTelefone,
};

export function SolicitarEbook({ children, className }: { children: ReactNode; className?: string }) {
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState("");
  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setErro("");
    try {
      const resposta = await fetch("/api/ebook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!resposta.ok) throw new Error();
      setEnviado(true);
      reset();
    } catch {
      setErro(`Não foi possível enviar. Tente novamente ou escreva para ${EMAIL_COMERCIAL}.`);
    }
  };

  const aoMudar = (aberto: boolean) => {
    if (aberto) {
      setEnviado(false);
      setErro("");
    }
  };

  return (
    <AlertDialog onOpenChange={aoMudar}>
      <AlertDialogTrigger className={className}>{children}</AlertDialogTrigger>
      <AlertDialogContent className="max-h-[90vh] max-w-xl overflow-y-auto bg-white dark:bg-white">
        <AlertDialogCancel aria-label="Fechar" className="absolute right-3 top-3 mt-0 h-9 w-9 border-0 p-0 shadow-none">
          <FiX size={20} />
        </AlertDialogCancel>

        {enviado ? (
          <div className="flex flex-col gap-4">
            <AlertDialogTitle className="pr-8 text-2xl font-bold">Solicitação enviada!</AlertDialogTitle>
            <AlertDialogDescription className="text-base text-gray-700">
              Recebemos seus dados. Nossa equipe comercial vai entrar em contato com você em breve.
            </AlertDialogDescription>
          </div>
        ) : (
          <>
            <div>
              <AlertDialogTitle className="pr-8 text-2xl font-bold">Solicitar e-book</AlertDialogTitle>
              <AlertDialogDescription className="mt-1 text-gray-600">
                Preencha seus dados e nossa equipe comercial entrará em contato com você.
              </AlertDialogDescription>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid grid-cols-6 gap-3">
              {campos.map(({ nome, label, tipo = "text", autoComplete, classe }) => (
                <label key={nome} className={`${classe} text-sm font-medium text-gray-700`}>
                  {label}
                  <Input
                    type={tipo}
                    autoComplete={autoComplete}
                    inputMode={nome === "cep" ? "numeric" : undefined}
                    maxLength={200}
                    aria-invalid={!!errors[nome]}
                    className="mt-1 h-11 text-base"
                    {...register(nome, {
                      onChange: (e) => {
                        const mascara = mascaras[nome];
                        if (mascara) setValue(nome, mascara(e.target.value));
                      },
                      validate: (v) => nome === "complemento" || !!v.trim() || "Campo obrigatório",
                      ...(nome === "email" && { pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "E-mail inválido" } }),
                      ...(nome === "cep" && { pattern: { value: /^\d{5}-\d{3}$/, message: "CEP inválido" } }),
                      ...(nome === "telefone" && { pattern: { value: /^\(\d{2}\) \d{4,5}-\d{4}$/, message: "Telefone inválido" } }),
                    })}
                  />
                  {errors[nome] && <span className="text-xs text-[#DF0209]">{errors[nome]?.message}</span>}
                </label>
              ))}
              <label className="col-span-2 text-sm font-medium text-gray-700 sm:col-span-1">
                UF
                <select
                  defaultValue=""
                  autoComplete="address-level1"
                  aria-invalid={!!errors.uf}
                  className="mt-1 h-11 w-full rounded-md border border-gray-200 bg-transparent px-2 text-base shadow-sm"
                  {...register("uf", { required: "Obrigatório" })}
                >
                  <option value="" disabled>--</option>
                  {UFS.map((uf) => <option key={uf}>{uf}</option>)}
                </select>
                {errors.uf && <span className="text-xs text-[#DF0209]">{errors.uf.message}</span>}
              </label>
              {erro && <p role="alert" className="col-span-6 text-sm text-[#DF0209]">{erro}</p>}
              <button
                type="submit"
                disabled={isSubmitting}
                className="col-span-6 mt-2 h-12 rounded-lg bg-[#DF0209] font-semibold text-white transition hover:bg-red-700 disabled:opacity-70"
              >
                {isSubmitting ? "Enviando..." : "Enviar solicitação"}
              </button>
            </form>
          </>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
}
