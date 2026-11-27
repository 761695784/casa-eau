import type { Metadata } from "next";
import Link from "next/link";
import { BriefcaseBusiness, Mail } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { contact } from "@/data/company";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Offres d'emploi", "Les offres d'emploi et de stage de la SODECA.");

export default function Page() {
  return (
    <>
      <PageHeader
        title="Offres d'emploi"
        intro="Les postes ouverts à la SODECA, à Boucotte-Village et dans les équipes commerciales."
        crumbs={[{ label: "Carrières", href: "/carrieres" }, { label: "Offres" }]}
      />
      <section className="bg-ecume pb-[clamp(80px,12vh,140px)] text-foret" data-nav-theme="light" aria-labelledby="aucune-offre">
        <div className="shell">
          <div className="grid gap-8 rounded-[28px_44px_30px_40px] bg-menthe p-[clamp(28px,5vw,64px)] lg:grid-cols-[auto_1fr] lg:items-center">
            <BriefcaseBusiness aria-hidden size={72} strokeWidth={1.2} className="text-casa" />
            <div>
              <h2 id="aucune-offre" className="t-display fs-3">Aucune offre n&apos;est affichée pour le moment</h2>
              <p className="mt-3 max-w-[56ch] text-[1.05rem] text-foret/80">
                Les offres seront publiées ici dès leur ouverture. En attendant, votre candidature spontanée est la bienvenue.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/carrieres/candidature-spontanee" className="btn btn-primary">Envoyer une candidature spontanée</Link>
                <a href={`mailto:${contact.emails.recrutement}`} className="btn btn-ghost"><Mail aria-hidden size={18} /> Écrire au recrutement</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
