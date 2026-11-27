import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { voices } from "@/data/people";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("La voix de l'eau", "La série « La voix de l'eau » : les collaboratrices et collaborateurs de la SODECA racontent leur métier.");

const tones = ["bg-menthe", "bg-ciel", "bg-[#FFF3C4]", "bg-bulle/50"];

export default function Page() {
  return (
    <>
      <PageHeader
        theme="ciel"
        title="La voix de l'eau"
        intro="Magasiniers, promoteurs, contrôleurs qualité, chefs de quai : vingt-trois collaborateurs de la SODECA racontent leur métier dans la série vidéo de l'entreprise."
        crumbs={[{ label: "Le groupe", href: "/groupe" }, { label: "La voix de l'eau" }]}
      >
        <a href="https://www.casamancaise.com/la-voix-de-leau/" target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
          Voir la série sur casamancaise.com <ExternalLink aria-hidden size={16} />
        </a>
      </PageHeader>
      <section className="bg-ecume py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-label="Les collaborateurs de la série">
        <ul className="shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {voices.map((v, i) => (
            <li key={v.name} className={`flex min-h-[220px] flex-col justify-between rounded-[22px_34px_24px_30px] p-6 ${tones[i % tones.length]}`}>
              <p className="text-[0.95rem] text-foret/70">{v.role}</p>
              <div>
                <p className="t-display text-[clamp(1.6rem,2.2vw,2.1rem)] leading-[0.95]">{v.name}</p>
                <p className="mt-2 text-[0.98rem] text-foret/80">{v.line}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="shell t-small mt-8 text-foret/75">Les vidéos restent hébergées sur les canaux officiels de la marque ; elles seront intégrées ici après accord.</p>
      </section>
    </>
  );
}
