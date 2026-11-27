import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EauHero } from "@/components/products/EauHero";
import { FiltrationScene } from "@/components/products/FiltrationScene";
import { OtherUniverses } from "@/components/products/OtherUniverses";
import { SceneFormats } from "@/components/home/SceneFormats";
import { Reveal } from "@/components/ui/Reveal";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { originFacts } from "@/data/company";
import { qhseCommitments } from "@/data/people";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Eau minérale",
  "L'eau minérale naturelle La Casamançaise, puisée à Boucotte Diembéring, en Casamance. Cinq formats, de 330 ml à 10 L.",
  "/assets/images/campagnes/eau-1-5l.webp",
);

const minerals = ["Calcium", "Magnésium", "Sodium", "Potassium", "Bicarbonates", "Sulfates", "Chlorures", "Nitrates", "Résidu sec", "pH"];

export default function Page() {
  return (
    <>
      <EauHero />

      {/* E02 — L'origine */}
      <section className="bg-ecume py-[clamp(80px,13vh,150px)] text-foret" data-nav-theme="light" aria-labelledby="e02-title">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <Reveal>
            <p className="t-small font-semibold text-casa">{originFacts.place}, {originFacts.region}</p>
            <h2 id="e02-title" className="t-display fs-1 mt-3 max-w-[11ch]">Une source, un territoire.</h2>
            <ul className="mt-8 grid gap-4">
              {originFacts.lines.map((l) => (
                <li key={l} className="t-lead flex gap-4 text-[1.1rem]">
                  <span aria-hidden className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-feuille" />
                  {l}
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="grid grid-cols-[1.3fr_1fr] gap-4">
            <div className="relative row-span-2 aspect-[3/4] overflow-hidden rounded-[30px_48px_32px_44px]">
              <Image src="/assets/images/casamance/palmier.webp" alt="Une femme coiffée de perles dorées, les yeux fermés, sous les palmes" fill sizes="(min-width: 1024px) 30vw, 55vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[40px_26px_36px_28px]">
              <Image src="/assets/images/casamance/ponton.webp" alt="Cinq jeunes hommes assis côte à côte sur un ponton, face au bolong" fill sizes="(min-width: 1024px) 22vw, 40vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[26px_40px_28px_36px]">
              <Image src="/assets/images/casamance/champs.webp" alt="Cultivateurs, outils sur l'épaule, dans un champ sous un rônier" fill sizes="(min-width: 1024px) 22vw, 40vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <FiltrationScene />

      {/* E04 — Composition minérale (en attente des données officielles) */}
      <section className="bg-foret py-[clamp(80px,12vh,140px)] text-ecume" data-nav-theme="dark" aria-labelledby="e04-title">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 id="e04-title" className="t-display fs-2 max-w-[14ch]">Une minéralisation équilibrée, un goût doux.</h2>
            <p className="t-lead max-w-[44ch] text-[1.1rem] text-ecume/80 lg:justify-self-end">
              Le tableau d&apos;analyse sera repris tel qu&apos;il figure sur l&apos;étiquette officielle. Aucune valeur n&apos;est publiée à ce jour sur le site de la marque.
            </p>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[24px_36px_26px_32px] bg-ecume/15 sm:grid-cols-5">
            {minerals.map((m) => (
              <div key={m} className="bg-foret px-5 py-6">
                <dt className="text-[0.95rem] text-ecume/70">{m}</dt>
                <dd className="t-display mt-2 text-[1.8rem] text-ecume/40" aria-label="Valeur à intégrer">—</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <DemoBadge dark>Valeurs à intégrer depuis l&apos;étiquette officielle, après validation de la SODECA.</DemoBadge>
          </div>
        </div>
      </section>

      <SceneFormats inUniverse />

      {/* E06 — Qualité */}
      <section className="bg-menthe py-[clamp(80px,12vh,140px)] text-foret" data-nav-theme="light" aria-labelledby="e06-title">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <h2 id="e06-title" className="t-display fs-2 max-w-[12ch]">La qualité, étape par étape.</h2>
            <p className="t-lead mt-6 max-w-[42ch] text-[1.1rem] text-foret/85">
              La SODECA fonde son système de management sur la norme ISO 22000, en intégrant progressivement ISO 9001. Sa gouvernance RSE a reçu le label RSE CNP niveau 2 en juin 2024.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/groupe/politique-qhse" className="btn btn-primary">Politique QHSE</Link>
              <Link href="/groupe/notre-savoir-faire" className="btn btn-ghost">Notre savoir-faire</Link>
            </div>
          </div>
          <ul className="grid gap-3">
            {qhseCommitments.slice(0, 4).map((c) => (
              <li key={c} className="rounded-[18px_26px_20px_24px] bg-ecume px-6 py-5 text-[1.02rem]">{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <OtherUniverses current="/eau-minerale" />
    </>
  );
}
