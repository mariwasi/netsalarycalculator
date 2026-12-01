import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Pagina non trovata | StipendioNetto",
  description:
    "La pagina che cerchi non esiste o è stata spostata. Torna alla homepage o usa il calcolatore dello stipendio netto.",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="inizio" className="bg-white text-[#16302A]">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
          <section className="rounded-[28px] bg-gradient-to-br from-[#004C3F] to-[#0A6B52] px-6 py-12 text-center text-white sm:px-9">
            <p className="text-sm font-bold tracking-[0.06em] text-[#C6F24E] uppercase">Errore 404</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-[2.1rem] sm:leading-tight">
              Pagina non trovata
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-base text-[#CDE8DC]">
              La pagina che cerchi non esiste o è stata spostata. Puoi tornare alla homepage oppure usare il
              calcolatore per stimare il tuo stipendio netto.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/"
                className="rounded-full bg-[#C6F24E] px-6 py-3 text-sm font-extrabold text-[#16302A] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(198,242,78,0.45)]"
              >
                Torna alla homepage
              </Link>
              <Link
                href="/#calcolatore"
                className="rounded-full border border-white/60 px-6 py-3 text-sm font-extrabold text-white transition duration-200 hover:border-white hover:bg-white/10"
              >
                Vai al calcolatore
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
