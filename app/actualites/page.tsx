import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { NewsBrowser } from "@/components/news/NewsBrowser";
import { articles } from "@/data/news";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Actualités", "Les chroniques de la SODECA et les actions RSE de la Casamançaise.");

export default function Page() {
  return (
    <>
      <PageHeader
        title="Actualités"
        intro="Partenariats, événements, vie des équipes et actions sur le terrain : les nouvelles de la Casamançaise et de la SODECA."
        crumbs={[{ label: "Actualités" }]}
      />
      <section className="bg-ecume pb-[clamp(80px,12vh,140px)] text-foret" data-nav-theme="light" aria-label="Articles">
        <div className="shell">
          <NewsBrowser items={articles} mode="news" />
        </div>
      </section>
    </>
  );
}
