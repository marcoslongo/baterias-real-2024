import { BASE_URL } from "@/constants/baseUrl";
import Script from "next/script";
import { FiDownload } from "react-icons/fi";

const PDF_URL = "/assets/images/CATALOGO-2026.pdf";

export async function generateMetadata() {
  return {
    title: 'Baterias Real - Catálogo',
    description: 'Baixe agora o nosso catálogo completo e conheça toda a linha de baterias especificações técnicas e soluções desenvolvidas para alto desempenho.',
    alternates: {
      canonical: `${BASE_URL}/catalogo`,
    },
  };
}

const topicos = [
  "Linhas Evolution, Gold, EFB e Convencional",
  "Especificações técnicas de cada modelo",
  "Aplicações por tipo de veículo",
  "A história e os valores da Baterias Real",
];

export default function Catalogo() {
  return (
    <main className="flex items-center py-16 lg:py-24">
      <div className="container">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Texto */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <span className="text-sm font-bold tracking-[0.25em] text-[#DF0209] uppercase">
              Catálogo de produtos 2026
            </span>
            <h1 className="font-bold text-4xl lg:text-5xl leading-tight">
              Toda a linha de baterias{" "}
              <span className="text-[#DF0209]">em um só lugar</span>
            </h1>
            <p className="text-base lg:text-lg text-gray-700">
              Baixe o catálogo completo e conheça especificações técnicas e soluções desenvolvidas
              para <strong>alto desempenho</strong>.
            </p>

            <ul className="flex flex-col gap-3">
              {topicos.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 bg-[#DF0209]" />
                  <span className="text-gray-800">{t}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              <a
                href={PDF_URL}
                download
                className="inline-flex items-center justify-center gap-2 bg-[#DF0209] text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transition"
              >
                Baixar catálogo
                <FiDownload size={20} />
              </a>
              <span className="text-sm text-gray-500">PDF · 46 MB</span>
            </div>
          </div>

          {/* Capa */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <a
              href={PDF_URL}
              download
              aria-label="Baixar catálogo"
              className="group relative w-64 lg:w-80 aspect-[170/240] rounded-r-xl rounded-l-sm shadow-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:rotate-[-1deg] bg-[linear-gradient(135deg,#DF0209_0%,#DF0209_18%,#1f1f1f_18%,#2b2b2b_55%,#DF0209_55%,#a00006_100%)]"
            >
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-black/30" />
              <div className="p-7 flex flex-col items-center h-full text-center">
                <p className="mt-8 text-white font-bold text-2xl lg:text-3xl tracking-widest uppercase leading-tight">
                  Catálogo
                  <span className="block text-sm lg:text-base tracking-[0.3em]">de produtos</span>
                  <span className="block text-4xl lg:text-5xl">2026</span>
                </p>
                <img src="/assets/images/logo-negativa.svg" alt="Baterias Real" className="w-32 mt-auto" />
                <p className="mt-2 text-[10px] font-bold text-white">Seu Destino. Nossa Energia!</p>
              </div>
            </a>
          </div>
        </div>
      </div>
      <Script
        async
        defer
        src="https://online.flippingbook.com/EmbedScriptUrl.aspx?m=redir&hid=716772771"
      />
    </main>
  );
}
