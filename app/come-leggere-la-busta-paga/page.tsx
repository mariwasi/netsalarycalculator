import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { EditorialJsonLd, EditorialPage } from "@/components/EditorialPage";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { parseEditorial } from "@/lib/editorial/parse";
import { OG_IMAGES, SITE_URL } from "@/lib/seo";

const title = "Come Leggere la Busta Paga: Guida Passo Passo";
const description =
  "Come leggere la busta paga in 6 passi: testata, presenze, competenze, trattenute e TFR. Esempio numerico completo e checklist in 5 minuti.";
const canonical = `${SITE_URL}/come-leggere-la-busta-paga`;
const doc = parseEditorial(readFileSync(path.join(process.cwd(), "content", "come-leggere-busta-paga-content.md"), "utf8"));

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, locale: "it_IT", type: "article", siteName: "StipendioNetto", images: OG_IMAGES },
  twitter: { card: "summary_large_image", title, description, images: ["/logo.webp"] },
};

export default function ComeLeggereLaBustaPagaPage() {
  return (
    <>
      <EditorialJsonLd doc={doc} />
      <Header />
      <main id="inizio">
        <EditorialPage
          doc={doc}
          subline="Per leggere la busta paga bastano 6 passi: testata, presenze, competenze, trattenute, progressivi e TFR — con un esempio vero da RAL 30.000 €."
          stats={[
            { value: "≈ 1.905 €", label: "Netto del mese", tone: "dark" },
            { value: "24.750,10 €", label: "netto annuo", tone: "lime" },
            { value: "1.903,85 €", label: "media di una mensilità", tone: "dark" },
          ]}
          callout="Sull'anno intero i conti tornano al centesimo: netto annuo 24.750,10 €, cioè una media di 1.903,85 € per mensilità."
        />
      </main>
      <Footer />
    </>
  );
}
