import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { EditorialJsonLd, EditorialPage } from "@/components/EditorialPage";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { parseEditorial } from "@/lib/editorial/parse";
import { OG_IMAGES, SITE_URL } from "@/lib/seo";

const title = "RAL 25000 Stipendio Netto: Quanto è il Netto al Mese (2026)";
const description =
  "RAL 25.000 €: lo stipendio netto è 1.667,93 € al mese (21.683,09 € l'anno) in Lombardia, 13 mensilità. Tabella per regione e mensilità.";
const canonical = `${SITE_URL}/stipendio-netto-ral-25000`;
const doc = parseEditorial(readFileSync(path.join(process.cwd(), "content", "stipendio-netto-ral-25000-content.md"), "utf8"));

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, locale: "it_IT", type: "article", siteName: "StipendioNetto", images: OG_IMAGES },
  twitter: { card: "summary_large_image", title, description, images: ["/logo.webp"] },
};

export default function StipendioNettoRal25000Page() {
  return (
    <>
      <EditorialJsonLd doc={doc} />
      <Header />
      <main id="inizio">
        <EditorialPage
          doc={doc}
          subline="Con una RAL di 25.000 € lo stipendio netto è 1.667,93 € al mese (21.683,09 € l'anno) in Lombardia, con 13 mensilità. Per regione e mensilità diverse, trovi i valori nella tabella."
          stats={[
            { value: "1.667,93 €", kicker: "MENSILE", label: "Netto mensile · Lombardia, 13 mensilità", tone: "lime" },
            { value: "21.683,09 €", kicker: "ANNUO", label: "Netto annuo, stesso caso", tone: "dark" },
            { value: "1.653,96–1.689,41 €", kicker: "PER REGIONE", label: "Netto mensile per regione, RAL 25.000 €", tone: "dark" },
          ]}
          chips={["RAL 25.000 €", "25000 euro lordi quanto sono netti", "mensilità", "addizionale regionale", "busta paga"]}
          callout="Ipotesi: dipendente privato, tempo indeterminato, anno intero, nessun familiare a carico, regole 2026. Il bonus di 1.200 € è incluso dove spetta; l'addizionale comunale è una stima dello 0,5%; l'addizionale regionale è l'aliquota base della regione."
        />
      </main>
      <Footer />
    </>
  );
}
