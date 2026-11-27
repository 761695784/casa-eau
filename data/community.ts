import type { NewsItem, Partner, RseAction, Testimonial } from "@/types/content";

const SITE = "https://www.casamancaise.com";

export const rseActions: RseAction[] = [
  {
    slug: "don-hopital-dalal-jamm",
    title: "Don à l'hôpital Dalal Jamm",
    date: "2026-10-15",
    category: "Engagement sociétal",
    summary: "Kits alimentaires, vêtements, chaussures et jouets remis au service d'oncologie pédiatrique.",
    image: "/assets/images/rse/don-dalal-jamm.webp",
    imageAlt: "L'équipe SODECA en tee-shirts verts autour des dons préparés",
    imageMatch: "toValidate",
    sourceUrl: `${SITE}/don-hopital-dalal-jamm/`,
  },
  {
    slug: "un-partenariat-fort-entre-la-sodeca-et-diembering",
    title: "Un partenariat fort avec Diembéring",
    date: "2026-05-23",
    category: "Développement local",
    summary: "La commune de Diembéring et la SODECA signent une convention pour construire une gare routière à Cap Skirring.",
    image: "/assets/images/rse/partenariat-diembering.webp",
    imageAlt: "Poignée de main lors de la signature d'une convention",
    imageMatch: "toValidate",
    sourceUrl: `${SITE}/un-partenariat-fort-entre-la-sodeca-et-diembering/`,
  },
  {
    slug: "ditribution-deau-a-hann",
    title: "Distribution d'eau à Hann",
    date: "2026-05-23",
    category: "Engagement sociétal",
    summary: "Après des kits alimentaires pour les familles, 1 000 bouteilles d'eau offertes au quai de pêche.",
    image: "/assets/images/rse/distribution-eau-hann.webp",
    imageAlt: "Un collaborateur décharge des bidons d'eau Casamançaise d'un camion",
    imageMatch: "toValidate",
    sourceUrl: `${SITE}/ditribution-deau-a-hann/`,
  },
  {
    slug: "la-sodeca-sengage-pour-les-meres-et-les-enfants-de-diembering",
    title: "Pour les mères et les enfants de Diembéring",
    date: "2026-05-12",
    category: "Engagement sociétal",
    summary: "Lancement du programme Baby Box Africa, qui accompagne 50 binômes mère-enfant.",
    sourceUrl: `${SITE}/la-sodeca-sengage-pour-les-meres-et-les-enfants-de-diembering/`,
  },
  {
    slug: "tri-des-dechets-a-la-sodeca",
    title: "Le tri des déchets à l'usine",
    date: "2026-05-10",
    category: "Environnement",
    summary: "Un programme structuré de tri et de gestion des déchets sur tout le site.",
    image: "/assets/images/rse/tri-des-dechets.webp",
    imageAlt: "Cinq bacs de tri colorés alignés contre un mur",
    imageMatch: "toValidate",
    sourceUrl: `${SITE}/tri-des-dechets-a-la-sodeca/`,
  },
  {
    slug: "visite-dusine-des-etudiants-en-master-1-socioliogie-uasz",
    title: "Les étudiants de l'UASZ à l'usine",
    date: "2026-05-10",
    category: "Engagement humain",
    summary: "Visite de l'usine de Boucotte-Diembéring par les étudiants en Master 1 de sociologie, dans le cadre d'un partenariat universitaire.",
    image: "/assets/images/rse/visite-uasz.webp",
    imageAlt: "Groupe d'étudiants en charlotte devant l'usine",
    imageMatch: "toValidate",
    sourceUrl: `${SITE}/visite-dusine-des-etudiants-en-master-1-socioliogie-uasz/`,
  },
  {
    slug: "memo-afterwork-du-21-aout-2026",
    title: "Afterwork aux Jardins de l'Usine",
    date: "2026-09-01",
    category: "Engagement humain",
    summary: "Un moment de cohésion entre collaborateurs, le 21 août 2026.",
    image: "/assets/images/rse/afterwork.webp",
    imageAlt: "Buffet dressé en plein air sous les arbres",
    imageMatch: "toValidate",
    sourceUrl: `${SITE}/memo-afterwork-du-21-aout-2026/`,
  },
];

export const latestNews: NewsItem[] = [
  {
    slug: "roadshow-gamou",
    title: "Roadshow Gamou",
    date: "2026-09-01",
    summary: "De Kaolack à Tivaouane, les équipes SODECA à la rencontre des fidèles.",
    sourceUrl: `${SITE}/roadshow-gamou/`,
  },
  {
    slug: "sodeca-mobilisee-pour-le-grand-magal",
    title: "SODECA mobilisée pour le Grand Magal",
    date: "2026-07-15",
    summary: "Une présence renforcée sur le terrain pour garantir eau et jus pendant le Grand Magal.",
    sourceUrl: `${SITE}/sodeca-mobilisee-pour-le-grand-magal/`,
  },
  {
    slug: "sodeca-partenaire-du-siagro-2026",
    title: "SODECA partenaire du SIAGRO 2026",
    date: "2026-04-15",
    summary: "Le salon de l'agroalimentaire, du 9 au 11 avril au CICAD de Diamniadio.",
    sourceUrl: `${SITE}/sodeca-partenaire-du-siagro-2026/`,
  },
];

/** Extraits courts et fidèles des témoignages publiés sur /vos-temoignages/. */
export const testimonials: Testimonial[] = [
  {
    author: "papa_cherif_niang",
    platform: "Facebook",
    quote: "Meilleure eau du Sénégal",
    sourceUrl: `${SITE}/vos-temoignages/`,
  },
  {
    author: "Sokhna Niasse Diakité",
    platform: "Facebook",
    quote: "Mon format préféré en bouteille incassable merci Casamançaise",
    sourceUrl: `${SITE}/vos-temoignages/`,
  },
  {
    author: "Mohamed Boye",
    platform: "Facebook",
    quote: "j'ai commencé depuis deux semaines à boire la casamancaise et franchement j'adore",
    sourceUrl: `${SITE}/vos-temoignages/`,
  },
  {
    author: "Jeanne Marie Mendy",
    platform: "Instagram",
    quote: "Surtout jus d'orange bi Casamançaise di défar, bobou amoul ngar",
    sourceUrl: `${SITE}/vos-temoignages/`,
  },
];

export const partners: Partner[] = [
  { name: "Académie Génération Foot", logo: "/assets/partners/generation-foot.webp" },
  { name: "Casa Sports", logo: "/assets/partners/casa-sports.webp" },
  { name: "Université Assane Seck de Ziguinchor", logo: "/assets/partners/uasz.webp" },
  { name: "FSJDA", logo: "/assets/partners/fsjda.webp" },
  { name: "Université Cheikh Anta Diop", logo: "/assets/partners/ucad.webp" },
  { name: "Fédération Sénégalaise de Volley-Ball", logo: "/assets/partners/fsvb.webp" },
  { name: "Université Alioune Diop de Bambey", logo: "/assets/partners/uadb.webp" },
  { name: "Keur Madior FC", logo: "/assets/partners/keur-madior.webp" },
  { name: "Les Aventuriers du Saloum", logo: "/assets/partners/aventuriers-du-saloum.webp" },
  { name: "Visit Sénégal", logo: "/assets/partners/visit-senegal.webp" },
  { name: "ASFD" },
  { name: "Dakar Sacré-Cœur" },
  { name: "Étoile Lusitana" },
  { name: "Fit Fatou" },
];

const months = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

/** Formate une date ISO (AAAA-MM-JJ) en français, sans dépendre du fuseau ni de l'horloge. */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d === 1 ? "1er" : d} ${months[m - 1]} ${y}`;
}
