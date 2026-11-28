"use client";

import Image from "next/image";
import { ExternalLink, ShieldCheck, TriangleAlert } from "lucide-react";
import { flavours, sparklingWater, waterFormats } from "@/data/products";
import { Card, PageHead, Pill } from "./ui";

type Row = { key: string; name: string; detail: string; image?: string; href: string; missing: string[] };

const water: Row[] = [...waterFormats, sparklingWater].map((f) => ({
  key: f.slug,
  name: f.name,
  detail: `${f.capacity} · « ${f.tagline} »`,
  image: f.image ?? f.poster,
  href: f.universe === "eau-gazeuse" ? "/eau-gazeuse" : `/eau-minerale/${f.slug}`,
  missing: [...(f.image || f.poster ? [] : ["photo"]), ...(f.verification.status === "verified" ? [] : ["source à vérifier"])],
}));

const juices: Row[] = flavours.map((f) => ({
  key: f.slug,
  name: f.name,
  detail: f.formats.join(", "),
  image: f.pack ?? f.compositionSmall,
  href: `/le-jus/${f.slug}`,
  missing: [...(f.pack ? [] : ["brique détourée"]), ...(f.nutrition?.length ? [] : ["valeurs nutritionnelles"]), ...(f.ingredients ? [] : ["ingrédients"])],
}));

/**
 * Catalogue : les produits réellement commercialisés, tels que publiés.
 * Lecture seule dans la démonstration (le catalogue ne s'invente pas) ; contrôle de complétude des fiches.
 */
export function ProductsView() {
  const toComplete = [...water, ...juices].filter((r) => r.missing.length);
  return (
    <div className="grid gap-6">
      <PageHead
        title="Produits"
        intro="Le catalogue publié sur le site : 6 formats d'eau et 8 saveurs de jus. Dans la démonstration, les fiches sont en lecture seule ; l'outil signale ce qu'il manque à chacune."
      />

      <Card className="flex flex-wrap items-center gap-4">
        {toComplete.length ? (
          <>
            <span className="grid size-11 place-items-center rounded-full bg-soleil/30 text-foret">
              <TriangleAlert aria-hidden size={20} />
            </span>
            <p className="flex-1">
              <strong>{toComplete.length} fiche{toComplete.length > 1 ? "s" : ""} à compléter</strong> avec des informations à obtenir auprès de la SODECA.
            </p>
          </>
        ) : (
          <>
            <span className="grid size-11 place-items-center rounded-full bg-menthe text-casa">
              <ShieldCheck aria-hidden size={20} />
            </span>
            <p className="flex-1 font-semibold">Toutes les fiches sont complètes.</p>
          </>
        )}
      </Card>

      {(
        [
          ["Eaux", water],
          ["Le Jus", juices],
        ] as const
      ).map(([title, rows]) => (
        <section key={title} aria-labelledby={`p-${title}`}>
          <h2 id={`p-${title}`} className="t-title mb-3 text-[1.4rem]">
            {title} <span className="text-foret/45">{rows.length}</span>
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {rows.map((r) => (
              <li key={r.key}>
                <Card className="flex h-full flex-col !p-4">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#f3f8f5]">
                    {r.image && <Image src={r.image} alt="" fill sizes="260px" className="object-contain p-2" />}
                  </div>
                  <p className="mt-3 font-semibold leading-snug">{r.name}</p>
                  <p className="text-[0.88rem] text-foret/60">{r.detail}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {r.missing.length ? r.missing.map((m) => <Pill key={m} tone="sun">Manque : {m}</Pill>) : <Pill tone="green">Fiche complète</Pill>}
                  </div>
                  <a href={r.href} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.9rem] font-semibold text-casa hover:underline">
                    Voir sur le site <ExternalLink aria-hidden size={14} />
                  </a>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
