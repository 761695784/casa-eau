import type { NavLink } from "@/types/content";

export const productUniverses = [
  {
    label: "Eau minérale",
    href: "/eau-minerale",
    description: "Puisée à Boucotte Diembéring, de 300 ml à 10 L.",
    image: "/assets/products/eau-1-5l.webp",
    imageAlt: "Bouteille La Casamançaise 1,5 L",
    links: [
      { label: "300 ml", href: "/eau-minerale/300-ml" },
      { label: "600 ml", href: "/eau-minerale/600-ml" },
      { label: "1 L", href: "/eau-minerale/1-l" },
      { label: "1,5 L", href: "/eau-minerale/1-5-l" },
      { label: "10 L", href: "/eau-minerale/10-l" },
    ],
  },
  {
    label: "Eau gazeuse",
    href: "/eau-gazeuse",
    description: "Des bulles bien de chez nous.",
    image: "/assets/products/gazeuse-750ml.webp",
    imageAlt: "Bouteille La Casamançaise La Gazeuse",
    links: [{ label: "La Gazeuse 750 ml", href: "/eau-gazeuse" }],
  },
  {
    label: "Le Jus",
    href: "/le-jus",
    description: "Le jus au goût du terroir, huit saveurs.",
    image: "/assets/products/jus-maad-mangue.webp",
    imageAlt: "Brique Casamançaise Le Jus Maad-Mangue",
    links: [
      { label: "Maad-Mangue", href: "/le-jus/maad-mangue" },
      { label: "Bissap-Menthe", href: "/le-jus/bissap-menthe" },
      { label: "Ditax", href: "/le-jus/ditax" },
      { label: "Bouye-Gingembre", href: "/le-jus/bouye-gingembre" },
      { label: "Orange", href: "/le-jus/orange" },
      { label: "Ananas", href: "/le-jus/ananas" },
      { label: "Tropical", href: "/le-jus/tropical" },
      { label: "Mangue", href: "/le-jus/mangue" },
    ],
  },
] as const;

export const mainNav: NavLink[] = [
  { label: "Le Groupe", href: "/groupe" },
  { label: "Nos engagements", href: "/nos-engagements" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  univers: [
    { label: "Nos produits", href: "/nos-produits" },
    { label: "Eau minérale", href: "/eau-minerale" },
    { label: "Eau gazeuse", href: "/eau-gazeuse" },
    { label: "Le Jus", href: "/le-jus" },
  ],
  groupe: [
    { label: "Le groupe SODECA", href: "/groupe" },
    { label: "Notre histoire", href: "/groupe/notre-histoire" },
    { label: "Notre savoir-faire", href: "/groupe/notre-savoir-faire" },
    { label: "La voix de l'eau", href: "/groupe/la-voix-de-leau" },
    { label: "Politique QHSE", href: "/groupe/politique-qhse" },
    { label: "Nos engagements", href: "/nos-engagements" },
  ],
  utile: [
    { label: "Actualités", href: "/actualites" },
    { label: "Témoignages", href: "/temoignages" },
    { label: "Médiathèque", href: "/mediatheque" },
    { label: "Carrières", href: "/carrieres" },
    { label: "Espace professionnel", href: "/professionnels" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Confidentialité", href: "/politique-de-confidentialite" },
    { label: "Administration (démo)", href: "/admin" },
  ],
} satisfies Record<string, NavLink[]>;
