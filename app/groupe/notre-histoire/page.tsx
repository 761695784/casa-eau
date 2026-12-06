import type { Metadata } from "next";
import { HistoireFilm } from "@/components/groupe/HistoireFilm";
import { HistoireHero } from "@/components/groupe/HistoireHero";
import { Timeline } from "@/components/groupe/Timeline";
import { milestones } from "@/data/company";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Notre histoire", "Les grandes étapes de la SODECA et de la Casamançaise, de 2016 à aujourd'hui.");

export default function Page() {
  return (
    <>
      <HistoireHero />
      <HistoireFilm />
      <section id="frise" className="scroll-mt-[var(--header-h)] bg-foret py-[clamp(80px,13vh,150px)] text-ecume" data-nav-theme="dark" aria-label="Frise chronologique">
        <div className="shell max-w-[980px]">
          <Timeline items={milestones} />
        </div>
      </section>
    </>
  );
}
