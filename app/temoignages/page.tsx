import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { allTestimonials } from "@/data/people";
import { partners } from "@/data/community";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Témoignages", "Ce que disent celles et ceux qui boivent la Casamançaise, et les partenaires de la marque.");

const tones = ["bg-menthe", "bg-[#FFF3C4]", "bg-ciel", "bg-ecume"];

export default function Page() {
  return (
    <>
      <PageHeader
        theme="menthe"
        title="Vos témoignages"
        intro="Des messages publiés par des consommateurs sur les réseaux sociaux, repris tels quels, en français comme en wolof."
        crumbs={[{ label: "Témoignages" }]}
      />
      <section className="bg-foret py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="dark" aria-label="Témoignages">
        <ul className="shell columns-1 gap-4 sm:columns-2 lg:columns-3">
          {allTestimonials.map((t, i) => (
            <li key={t.author + i} className={`mb-4 break-inside-avoid rounded-[22px_34px_24px_30px] p-7 ${tones[i % tones.length]}`}>
              <blockquote>
                <p className={`t-title leading-tight ${t.quote.length < 40 ? "text-[clamp(1.8rem,2.6vw,2.4rem)]" : "text-[1.35rem]"}`}>« {t.quote} »</p>
                <footer className="mt-4 text-[0.95rem] text-foret/70">
                  {t.author} <span aria-hidden>·</span> {t.platform}
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
        <div className="shell mt-6">
          <a href="https://www.casamancaise.com/vos-temoignages/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ecume/75 underline underline-offset-4 hover:text-ecume">
            Source : casamancaise.com/vos-temoignages <ExternalLink aria-hidden size={14} />
          </a>
        </div>
      </section>
      <section className="bg-ecume py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="partenaires">
        <div className="shell">
          <h2 id="partenaires" className="t-display fs-2">Ils nous font confiance</h2>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {partners.map((p) => (
              <li key={p.name} className="flex aspect-[4/3] items-center justify-center rounded-[18px_28px_20px_24px] bg-white p-6">
                {p.logo ? (
                  <Image src={p.logo} alt={p.name} width={200} height={120} className="max-h-full w-auto object-contain" />
                ) : (
                  <span className="t-title text-center text-[1.2rem]">{p.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
