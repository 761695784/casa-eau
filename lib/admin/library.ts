import { articles, type Media } from "@/data/news";

/** Photos déjà présentes sur le site, proposées dans la médiathèque de l'admin. */
export function siteLibrary(): (Media & { from: string })[] {
  const seen = new Set<string>();
  const out: (Media & { from: string })[] = [];
  const add = (m: Media | undefined, from: string) => {
    if (!m || seen.has(m.src)) return;
    seen.add(m.src);
    out.push({ ...m, from });
  };
  for (const a of articles) {
    add(a.cover, a.title);
    a.gallery?.forEach((g) => add(g, a.title));
  }
  const extra: [string, number, number, string][] = [
    ["/assets/images/casamance/chemin-ecole.webp", 2000, 851, "Deux écoliers sur un chemin de terre rouge"],
    ["/assets/images/casamance/palmier-jaune.webp", 2000, 841, "Une femme en robe jaune appuyée sur un palmier"],
    ["/assets/images/casamance/lumiere.webp", 2000, 842, "Une jeune femme dans la lumière du soir"],
    ["/assets/images/casamance/case.webp", 1300, 676, "Une personne devant une case au toit de chaume"],
    ["/assets/images/photos/eau-bolong.webp", 1500, 843, "Bouteille La Casamançaise au bord du bolong"],
  ];
  extra.forEach(([src, width, height, alt]) => add({ src, width, height, alt }, "Campagne « de la Terre à l'Eau »"));
  return out;
}
