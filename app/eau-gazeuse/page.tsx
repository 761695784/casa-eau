import type { Metadata } from "next";
import Image from "next/image";
import { GazeuseHero } from "@/components/products/GazeuseHero";
import { BottleShowcase } from "@/components/products/BottleShowcase";
import { OtherUniverses } from "@/components/products/OtherUniverses";
import { AutoVideo } from "@/components/immersive/AutoVideo";
import { FilmDialog } from "@/components/immersive/FilmDialog";
import { Reveal } from "@/components/ui/Reveal";
import { sparklingWater } from "@/data/products";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Eau gazeuse",
  "La Gazeuse de la Casamançaise, sénégalaisement pétillante : des bulles bien de chez nous, en bouteille de 750 ml.",
  "/assets/images/campagnes/gazeuse-750ml.webp",
);

export default function Page() {
  return (
    <>
      <GazeuseHero />

      <BottleShowcase
        id="g02"
        which="gazeuse-750ml"
        theme="menthe"
        fallback={{ src: sparklingWater.image!, alt: "Bouteille La Casamançaise La Gazeuse 750 ml", w: 232, h: 917 }}
        title="Des bulles bien de chez nous."
        lead="La bouteille verte de La Gazeuse, avec l'étiquette aux feuillages de la Casamance."
        notes={[
          { label: "Format", value: `Bouteille de ${sparklingWater.capacity}` },
          { label: "Signature", value: "« Sénégalaisement pétillante »" },
          { label: "Un produit de la SODECA", value: "La Société d'Embouteillage Casamançaise, qui produit l'eau Casamançaise depuis 2016." },
        ]}
      />

      {/* G03 — À servir bien frais */}
      <section className="relative overflow-hidden bg-ecume py-[clamp(80px,13vh,150px)] text-foret" data-nav-theme="light" aria-labelledby="g03-title">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[520px] overflow-hidden rounded-[999px_999px_36px_36px] bg-verre">
            <AutoVideo
              src="/assets/videos/gazeuse-versee.mp4"
              poster="/assets/videos/gazeuse-versee-poster.webp"
              alt="Extrait du film officiel : La Gazeuse est versée dans un verre"
              className="h-full w-full object-cover"
            />
          </div>
          <Reveal>
            <h2 id="g03-title" className="t-display fs-1 max-w-[10ch]">À servir bien fraîche.</h2>
            <p className="t-lead fs-lead mt-6 max-w-[36ch] text-foret/85">
              Une bulle fine, un verre, une tranche de citron. Au déjeuner, en terrasse ou pour accompagner un plat de chez nous.
            </p>
            <div className="mt-9">
              <FilmDialog src="/assets/videos/gazeuse-film.mp4" poster="/assets/videos/gazeuse-bulles-poster.webp" title="Film La Gazeuse" label="Voir le film La Gazeuse" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* G04 — Campagne */}
      <section className="bg-ciel py-[clamp(80px,12vh,140px)] text-foret" data-nav-theme="light" aria-labelledby="g04-title">
        <div className="shell">
          <h2 id="g04-title" className="t-display fs-2 max-w-[16ch]">La Gazeuse en images</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-[1.1fr_0.9fr_1fr]">
            <figure className="relative aspect-square overflow-hidden rounded-[26px_40px_28px_36px] bg-white">
              <Image src="/assets/images/campagnes/gazeuse-petillante.webp" alt="Affiche « La Gazeuse, sénégalaisement pétillante » : une main ouvre la bouteille" fill sizes="(min-width: 768px) 35vw, 100vw" className="object-cover" />
            </figure>
            <figure className="relative aspect-[675/1200] overflow-hidden rounded-[40px_26px_36px_28px] md:aspect-auto">
              <Image src="/assets/images/campagnes/gazeuse-terrasse.webp" alt="La Gazeuse servie en terrasse, au coucher du soleil" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
            </figure>
            <figure className="relative aspect-square overflow-hidden rounded-[28px_36px_26px_40px] bg-white">
              <Image src="/assets/products/pack-gazeuse.webp" alt="Pack de trois bouteilles La Gazeuse 750 ml" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-contain p-6" />
            </figure>
          </div>
          <p className="t-small mt-5 text-foret/70">Visuels de campagne officiels de la marque.</p>
        </div>
      </section>

      <OtherUniverses current="/eau-gazeuse" />
    </>
  );
}
