import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { EditorialJsonLd, EditorialPage } from "@/components/EditorialPage";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { parseEditorial } from "@/lib/editorial/parse";
import { OG_IMAGES, SITE_URL } from "@/lib/seo";

const title = "RAL 35000 Stipendio Netto: Quanto è il Netto al Mese (2026)";
const description =
  "RAL 35.000 €: lo stipendio netto è 2.014,74 € al mese (26.191,60 € l'anno) in Lombardia, 13 mensilità. Tabella per regione e mensilità.";
const canonical = `${SITE_URL}/stipendio-netto-ral-35000`;
const doc = parseEditorial(readFileSync(path.join(process.cwd(), "content", "stipendio-netto-ral-35000-content.md"), "utf8"));

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, locale: "it_IT", type: "article", siteName: "StipendioNetto", images: OG_IMAGES },
  twitter: { card: "summary_large_image", title, description, images: ["/logo.webp"] },
};

export default function StipendioNettoRal35000Page() {
  return (
    <>
      <EditorialJsonLd doc={doc} />
      <Header />
      <main id="inizio">
        <EditorialPage
          doc={doc}
          subline="Con una RAL di 35.000 € lo stipendio netto è 2.014,74 € al mese (26.191,60 € l'anno) in Lombardia, con 13 mensilità. Per regione e mensilità diverse, trovi i valori nella tabella."
          stats={[
            { value: "2.014,74 €", kicker: "MENSILE", label: "Netto mensile · Lombardia, 13 mensilità", tone: "lime" },
            { value: "26.191,60 €", kicker: "ANNUO", label: "Netto annuo, stesso caso", tone: "dark" },
            { value: "1.981,86–2.044,81 €", kicker: "PER REGIONE", label: "Netto mensile per regione, RAL 35.000 €", tone: "dark" },
          ]}
          chips={["RAL 35.000 €", "35000 euro lordi quanto sono netti", "mensilità", "addizionale regionale", "busta paga"]}
          callout="Ipotesi: dipendente privato, tempo indeterminato, anno intero, nessun familiare a carico, regole 2026. Il bonus di 1.200 € non spetta a questo livello di reddito; l'addizionale comunale è una stima dello 0,5%; l'addizionale regionale è l'aliquota base della regione."
        />
      </main>
      <Footer />
    </>
  );
}
