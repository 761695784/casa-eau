import type { Metadata } from "next";
import { NewsHero } from "@/components/news/NewsHero";
import { NewsBrowser } from "@/components/news/NewsBrowser";
import { articles } from "@/data/news";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Actualités", "Les chroniques de la SODECA et les actions RSE de la Casamançaise.");

export default function Page() {
  return (
    <>
      <NewsHero />
      <section className="bg-ecume pb-[clamp(64px,10vh,120px)] pt-[clamp(56px,9vh,100px)] text-foret" data-nav-theme="light" aria-labelledby="tous-les-articles">
        <div className="shell">
          <h2 id="tous-les-articles" className="t-display fs-2 mb-8">Tous les articles</h2>
          <NewsBrowser items={articles} mode="news" showFeatured={false} />
        </div>
      </section>
    </>
  );
}
