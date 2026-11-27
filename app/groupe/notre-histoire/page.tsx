import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Timeline } from "@/components/groupe/Timeline";
import { milestones } from "@/data/company";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Notre histoire", "Les grandes étapes de la SODECA et de la Casamançaise, de 2016 à aujourd'hui.");

export default function Page() {
  return (
    <>
      <PageHeader
        title="Notre histoire"
        intro="Depuis 2016, une eau minérale née en Casamance, puis des bulles et des jus. Les étapes publiées par l'entreprise."
        crumbs={[{ label: "Le groupe", href: "/groupe" }, { label: "Notre histoire" }]}
        image={{ src: "/assets/images/casamance/chemin-ecole.webp", alt: "Deux écoliers main dans la main sur un chemin de terre rouge bordé de verdure" }}
      />
      <section className="bg-foret py-[clamp(80px,13vh,150px)] text-ecume" data-nav-theme="dark" aria-label="Frise chronologique">
        <div className="shell max-w-[980px]">
          <Timeline items={milestones} />
        </div>
      </section>
    </>
  );
}
