import { BASE_URL } from "@/constants/baseUrl";
import { FiDownload } from "react-icons/fi";

const PDF_URL = "/assets/docs/ebook-baterias-real-46-anos.pdf";

export async function generateMetadata() {
  return {
    title: "Baterias Real - E-book",
    description:
      "Baixe gratuitamente o e-book com a história da Baterias Real: 46 anos, de uma oficina em Realeza (PR) a uma indústria presente em 19 estados.",
    alternates: {
      canonical: `${BASE_URL}/ebook`,
    },
  };
}

const topicos = [
  "A origem em Realeza (PR), em 1980",
  "Como a bateria é fabricada, do chumbo à expedição",
  "Certificações ISO 9001 e INMETRO",
  "Logística reversa, energia solar e água da chuva",
];

export default function Ebook() {
  return (
    <main className="flex items-center py-16 lg:py-24">
      <div className="container">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Texto */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <span className="text-sm font-bold tracking-[0.25em] text-[#DF0209] uppercase">
              E-book gratuito
            </span>
            <h1 className="font-bold text-4xl lg:text-5xl leading-tight">
              Para longas jornadas,{" "}
              <span className="text-[#DF0209]">muito mais energia</span>
            </h1>
            <p className="text-base lg:text-lg text-gray-700">
              A história da Baterias Real: de uma oficina de reforma no sudoeste do Paraná a uma
              indústria presente em <strong>19 estados</strong> brasileiros.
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
                Baixar e-book
                <FiDownload size={20} />
              </a>
              <span className="text-sm text-gray-500">PDF · 41 páginas · 1,3 MB</span>
            </div>
          </div>

          {/* Capa */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <a
              href={PDF_URL}
              download
              aria-label="Baixar e-book"
              className="group relative w-64 lg:w-80 aspect-[170/240] bg-[#15181D] rounded-r-xl rounded-l-sm shadow-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:rotate-[-1deg]"
            >
              <div className="h-3 bg-[#DF0209]" />
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-black/30" />
              <div className="p-7 flex flex-col h-[calc(100%-12px)]">
                <img src="/assets/images/logo-negativa.svg" alt="Baterias Real" className="w-28" />
                <div className="mt-auto">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-red-200 uppercase">
                    Memória institucional · 1980–2026
                  </p>
                  <p className="mt-3 text-white font-bold text-2xl lg:text-3xl leading-tight">
                    Para longas jornadas,{" "}
                    <span className="text-[#DF0209]">muito mais energia</span>
                  </p>
                  <div className="mt-6 flex justify-between text-[10px] tracking-widest text-gray-400 uppercase">
                    <span>Realeza · PR</span>
                    <span className="text-white font-bold">46 anos</span>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
