import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { sodecaFacts } from "@/data/company";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Le groupe SODECA",
  "La Société d'Embouteillage Casamançaise produit l'eau Casamançaise depuis 2016, depuis son siège de Boucotte-Village, commune de Diembéring.",
  "/assets/images/sodeca/usine.webp",
);

const values = [
  { title: "Une croissance inclusive et durable", text: "Une croissance pensée pour durer et pour profiter au territoire." },
  { title: "L'emploi des femmes et des jeunes", text: "Favoriser l'emploi des femmes et des jeunes en Casamance." },
  { title: "Un ancrage local", text: "Un siège installé à Boucotte-Village, près du Cap Skirring, plutôt qu'à Dakar." },
];

const sections = [
  { href: "/groupe/notre-histoire", title: "Notre histoire", text: "De 2016 à Casamançaise Le Jus.", image: "/assets/images/casamance/chemin-ecole.webp" },
  { href: "/groupe/notre-savoir-faire", title: "Notre savoir-faire", text: "De la source à la bouteille.", image: "/assets/images/sodeca/engagement-humain.webp" },
  { href: "/groupe/la-voix-de-leau", title: "La voix de l'eau", text: "Les femmes et les hommes de la SODECA.", image: "/assets/images/sodeca/cultivateur.webp" },
  { href: "/groupe/politique-qhse", title: "Politique QHSE", text: "Qualité, hygiène, sécurité, environnement.", image: "/assets/images/casamance/goutte.webp" },
];

export default function Page() {
  return (
    <>
      <PageHeader
        theme="dark"
        title="Le groupe SODECA"
        intro="La Société d'Embouteillage Casamançaise produit l'eau Casamançaise depuis 2016, depuis son siège de Boucotte-Village, commune de Diembéring."
        crumbs={[{ label: "Le groupe" }]}
        image={{ src: "/assets/images/sodeca/usine.webp", alt: "Des opératrices sur une ligne d’embouteillage de la SODECA" }}
      >
        <Image src="/assets/branding/logo-sodeca.webp" alt="SODECA" width={600} height={106} className="mt-10 h-auto w-[220px] rounded-lg bg-ecume p-3" />
      </PageHeader>

      <section className="bg-ecume py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-label="Chiffres clés">
        <dl className="shell grid gap-10 md:grid-cols-3">
          {sodecaFacts.map((f, i) => (
            <Reveal key={f.value} delay={i * 0.08}>
              <dt className="t-display text-[clamp(4rem,9vw,8rem)] leading-[0.85] text-casa">{f.value}</dt>
              <dd className="mt-4 max-w-[30ch] text-[1.1rem] text-foret/85">{f.label}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="bg-menthe py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="valeurs">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <h2 id="valeurs" className="t-display fs-2 max-w-[12ch]">Ce qui nous guide</h2>
          <ul className="grid gap-8">
            {values.map((v) => (
              <li key={v.title} className="border-t border-foret/20 pt-6">
                <h3 className="t-title text-[1.6rem]">{v.title}</h3>
                <p className="mt-2 max-w-[48ch] text-foret/80">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ecume py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="explorer">
        <div className="shell">
          <h2 id="explorer" className="t-display fs-2">Découvrir le groupe</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {sections.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="group relative flex aspect-[16/10] items-end overflow-hidden rounded-[26px_40px_28px_36px] p-7 text-ecume">
                  <Image src={s.image} alt="" fill sizes="(min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,36,15,0)_35%,rgba(3,36,15,0.85)_100%)]" />
                  <span className="relative flex w-full items-end justify-between gap-4">
                    <span>
                      <span className="t-display block text-[clamp(1.9rem,3vw,2.8rem)]">{s.title}</span>
                      <span className="mt-1 block text-ecume/85">{s.text}</span>
                    </span>
                    <ArrowUpRight aria-hidden size={28} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
