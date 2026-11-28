import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Sprout, Users } from "lucide-react";
import { GroupeHero } from "@/components/groupe/GroupeHero";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Le groupe SODECA",
  "La Société d'Embouteillage Casamançaise produit l'eau Casamançaise depuis 2016, depuis son siège de Boucotte-Village, commune de Diembéring.",
  "/assets/images/sodeca/usine.webp",
);

const values = [
  {
    title: "Une croissance inclusive et durable",
    text: "Une croissance pensée pour durer et pour profiter au territoire.",
    image: "/assets/images/casamance/champs.webp",
    alt: "Des cultivateurs, outils sur l'épaule, dans un champ sous un rônier",
    Icon: Sprout,
  },
  {
    title: "L'emploi des femmes et des jeunes",
    text: "Favoriser l'emploi des femmes et des jeunes en Casamance.",
    image: "/assets/images/sodeca/usine.webp",
    alt: "Des opératrices sur une ligne d'embouteillage de la SODECA",
    Icon: Users,
  },
  {
    title: "Un ancrage local",
    text: "Un siège installé à Boucotte-Village, près du Cap Skirring, plutôt qu'à Dakar.",
    image: "/assets/images/casamance/case.webp",
    alt: "Une personne en vert lève les mains vers le ciel devant une case au toit de chaume",
    Icon: MapPin,
  },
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
      <GroupeHero />

      <section className="bg-menthe py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="valeurs">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <h2 id="valeurs" className="t-display fs-1 max-w-[12ch]">Ce qui nous guide</h2>
            <p className="t-lead max-w-[36ch] text-[1.1rem] text-foret/85 lg:pb-3">Trois valeurs portées par la SODECA depuis Boucotte-Village.</p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map(({ title, text, image, alt, Icon }, i) => (
              <li key={title} className={i === 1 ? "md:mt-16" : i === 2 ? "md:mt-8" : ""}>
                <article className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-[28px_44px_30px_40px] bg-foret p-7 text-ecume max-md:aspect-[4/5]">
                  <Image src={image} alt={alt} fill sizes="(min-width: 768px) 32vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]" />
                  <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,36,15,0.05)_25%,rgba(3,36,15,0.9)_100%)]" />
                  <span aria-hidden className="absolute left-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-soleil text-foret">
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <div className="relative">
                    <h3 className="t-display text-[clamp(1.9rem,2.6vw,2.6rem)] leading-[0.95]">{title}</h3>
                    <p className="mt-3 max-w-[32ch] text-ecume/90">{text}</p>
                  </div>
                </article>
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
