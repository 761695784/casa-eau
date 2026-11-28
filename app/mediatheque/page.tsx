import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { FilmDialog } from "@/components/immersive/FilmDialog";
import { Gallery, type Photo } from "@/components/media/Gallery";
import { waterFormats } from "@/data/products";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("Médiathèque", "Films, campagnes et photographies de la Casamançaise.");

const films = [
  { src: "/assets/videos/jus-film.mp4", poster: "/assets/videos/jus-film-poster.webp", title: "Film Casamançaise Le Jus", label: "Casamançaise Le Jus, le film" },
  { src: "/assets/videos/gazeuse-film.mp4", poster: "/assets/videos/gazeuse-bulles-poster.webp", title: "Film La Gazeuse", label: "La Gazeuse, le film" },
];

const photos: Photo[] = [
  { src: "/assets/images/photos/eau-bolong.webp", alt: "Trois bouteilles La Casamançaise posées dans l'eau d'un bolong, la mangrove en arrière-plan", w: 1500, h: 843 },
  { src: "/assets/images/photos/eau-1-5l-feuillage.webp", alt: "Une bouteille La Casamançaise 1,5 L posée dans le sable, entre les feuilles", w: 1500, h: 843 },
  { src: "/assets/images/photos/eau-plage.webp", alt: "Une petite bouteille La Casamançaise sous les palmes, la plage en arrière-plan", w: 800, h: 684 },
  { src: "/assets/images/casamance/chemin-ecole.webp", alt: "Deux écoliers main dans la main sur un chemin de terre rouge bordé de verdure", w: 2000, h: 851 },
  { src: "/assets/images/campagnes/eau-1-5l.webp", alt: "Campagne La Casamançaise 1,5 L « L'incontournable »", w: 1080, h: 1080 },
  { src: "/assets/images/casamance/palmier-jaune.webp", alt: "Une femme en robe jaune appuyée sur un palmier penché au-dessus du bolong", w: 2000, h: 841 },
  { src: "/assets/images/campagnes/gazeuse-terrasse.webp", alt: "La Gazeuse servie en terrasse, au coucher du soleil", w: 675, h: 1200 },
  { src: "/assets/images/casamance/champs.webp", alt: "Cultivateurs, outils sur l'épaule, dans un champ sous un rônier", w: 1300, h: 676 },
  { src: "/assets/flavours/tey-mu-neex.webp", alt: "Campagne « Tey mu neex » : la gamme Casamançaise Le Jus et ses fruits", w: 1920, h: 1080 },
  { src: "/assets/images/casamance/fromager.webp", alt: "Une femme en robe rouge assise sur les racines d'un fromager", w: 1300, h: 676 },
  { src: "/assets/images/campagnes/ndoxu-reewmi.webp", alt: "Campagne « Ndoxu reewmi » : un car rapide chargé de bouteilles traverse la carte du Sénégal", w: 1640, h: 856 },
  { src: "/assets/images/casamance/regard.webp", alt: "Portrait d'une femme drapée de bleu, regard vers l'horizon", w: 1300, h: 676 },
  { src: "/assets/images/campagnes/gazeuse-petillante.webp", alt: "Affiche « La Gazeuse, sénégalaisement pétillante »", w: 447, h: 447 },
  { src: "/assets/images/casamance/ponton.webp", alt: "Cinq jeunes hommes assis côte à côte sur un ponton, face au bolong", w: 1300, h: 676 },
  { src: "/assets/images/campagnes/eau-10l.webp", alt: "Campagne La Casamançaise 10 L « La généreuse »", w: 1080, h: 1080 },
  { src: "/assets/images/casamance/case.webp", alt: "Une personne en vert lève les mains vers le ciel devant une case au toit de chaume", w: 1300, h: 676 },
  { src: "/assets/images/casamance/palmier.webp", alt: "Une femme coiffée de perles dorées, les yeux fermés, sous les palmes", w: 1300, h: 676 },
  { src: "/assets/images/campagnes/eau-1l.webp", alt: "Campagne La Casamançaise 1 L « L'élégante »", w: 1080, h: 1080 },
  { src: "/assets/images/casamance/lumiere.webp", alt: "Une jeune femme, les yeux mi-clos, dans la lumière du soir", w: 2000, h: 842 },
];

export default function Page() {
  return (
    <>
      <PageHeader
        theme="dark"
        title="Médiathèque"
        intro="Les films et les images de la marque, réunis au même endroit."
        crumbs={[{ label: "Médiathèque" }]}
      />
      <section className="bg-foret pb-[clamp(72px,11vh,130px)] text-ecume" data-nav-theme="dark" aria-labelledby="films">
        <div className="shell">
          <h2 id="films" className="t-display fs-3">Films</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {films.map((f) => (
              <FilmDialog key={f.src} variant="card" className="aspect-video" {...f} />
            ))}
          </div>
          <h3 className="t-title mt-14 text-[1.5rem]">Une bouteille pour chaque occasion</h3>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
            {waterFormats.filter((f) => f.video).map((f) => (
              <FilmDialog key={f.slug} variant="card" square className="aspect-square" src={f.video!} poster={f.poster!} title={`Film ${f.name}`} label={`${f.capacity} · ${f.tagline}`} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ecume py-[clamp(72px,11vh,130px)] text-foret" data-nav-theme="light" aria-labelledby="photos">
        <div className="shell">
          <h2 id="photos" className="t-display fs-3">Photographies et campagnes</h2>
          <div className="mt-8">
            <Gallery photos={photos} />
          </div>
        </div>
      </section>
    </>
  );
}
