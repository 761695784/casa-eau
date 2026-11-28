import type { Flavour, WaterFormat } from "@/types/content";

const SITE = "https://www.casamancaise.com";
const WATER_PAGE = `${SITE}/la-casamancaise-eau-minerale-de-la-casamance/`;
const JUICE_PAGE = `${SITE}/nos-jus/`;

/**
 * Formats d'eau minérale.
 * Petits formats : 300 ml « l'astucieuse » et 600 ml « la populaire », comme le site officiel et les
 * étiquettes des photos produit (décision Majeli Connect, 27/11/2026). Les deux films d'animation
 * affichent 330 ml / 500 ml : ils ne sont pas utilisés ; ces formats sont illustrés par les photos.
 */
export const waterFormats: WaterFormat[] = [
  {
    slug: "300-ml",
    universe: "eau-minerale",
    name: "La Casamançaise 300 ml",
    capacity: "300 ml",
    ml: 300,
    tagline: "L'astucieuse",
    image: "/assets/images/photos/format-300ml.webp",
    poster: "/assets/images/photos/format-300ml.webp",
    verification: { status: "verified", sourceUrl: WATER_PAGE },
  },
  {
    slug: "600-ml",
    universe: "eau-minerale",
    name: "La Casamançaise 600 ml",
    capacity: "600 ml",
    ml: 600,
    tagline: "La populaire",
    image: "/assets/images/photos/format-600ml.webp",
    poster: "/assets/images/photos/format-600ml.webp",
    verification: { status: "verified", sourceUrl: WATER_PAGE },
  },
  {
    slug: "1-l",
    universe: "eau-minerale",
    name: "La Casamançaise 1 L",
    capacity: "1 L",
    ml: 1000,
    tagline: "L'élégante",
    video: "/assets/videos/formats/eau-1l.mp4",
    poster: "/assets/videos/formats/eau-1l-poster.webp",
    verification: { status: "verified", sourceUrl: WATER_PAGE },
  },
  {
    slug: "1-5-l",
    universe: "eau-minerale",
    name: "La Casamançaise 1,5 L",
    capacity: "1,5 L",
    ml: 1500,
    tagline: "L'incontournable",
    image: "/assets/products/eau-1-5l.webp",
    video: "/assets/videos/formats/eau-1-5l.mp4",
    poster: "/assets/videos/formats/eau-1-5l-poster.webp",
    verification: { status: "verified", sourceUrl: WATER_PAGE },
  },
  {
    slug: "10-l",
    universe: "eau-minerale",
    name: "La Casamançaise 10 L",
    capacity: "10 L",
    ml: 10000,
    tagline: "La généreuse",
    image: "/assets/products/eau-10l.webp",
    video: "/assets/videos/formats/eau-10l.mp4",
    poster: "/assets/videos/formats/eau-10l-poster.webp",
    verification: { status: "verified", sourceUrl: WATER_PAGE },
  },
];

export const sparklingWater: WaterFormat = {
  slug: "750-ml",
  universe: "eau-gazeuse",
  name: "La Casamançaise La Gazeuse 750 ml",
  capacity: "750 ml",
  ml: 750,
  tagline: "Sénégalaisement pétillante",
  image: "/assets/products/gazeuse-750ml.webp",
  verification: { status: "verified", sourceUrl: "Étiquette de la bouteille et visuel « 750 ml La gazeuse »" },
};

export const flavours: Flavour[] = [
  {
    slug: "maad-mangue",
    name: "Maad-Mangue",
    packLabel: "Nectar Maad Mangue",
    description: "La purée de maad rencontre la mangue. La saveur dévoilée lors du lancement de Casamançaise Le Jus, en mai 2025.",
    ingredients:
      "Eau Casamançaise, purée de maad et de mangue, sucre, acidifiant acide citrique, stabilisant CMC, antioxydant vitamine C, édulcorant sucralose.",
    formats: ["1 L"],
    colors: { background: "#FEEA56", ink: "#05391D", accent: "#C6892A" },
    composition: "/assets/flavours/maad-mangue.webp",
    compositionSmall: "/assets/flavours/maad-mangue-sm.webp",
    pack: "/assets/products/jus-maad-mangue.webp",
    brickSide: "#bdad81",
    sourceUrl: JUICE_PAGE,
  },
  {
    slug: "bissap-menthe",
    name: "Bissap-Menthe",
    packLabel: "Bissap-Menthe",
    description: "Un extrait naturel de bissap relevé de menthe, la boisson de partage par excellence.",
    ingredients:
      "Eau Casamançaise, extrait naturel de bissap, extrait de menthe, sucre, acidifiant acide citrique, stabilisant CMC, antioxydant vitamine C, arôme vanille, édulcorant sucralose.",
    nutrition: [
      { label: "Énergie", value: "58 Kcal" },
      { label: "Sucres", value: "10,5 g" },
      { label: "Matières grasses", value: "0,05 g" },
      { label: "Protéines", value: "0,4 g" },
      { label: "Vitamine C", value: "31 mg" },
      { label: "Potassium", value: "119 mg" },
    ],
    formats: ["1 L"],
    colors: { background: "#A0477B", ink: "#F3F8F5", accent: "#F7B8D2" },
    composition: "/assets/flavours/bissap-menthe.webp",
    compositionSmall: "/assets/flavours/bissap-menthe-sm.webp",
    sourceUrl: JUICE_PAGE,
  },
  {
    slug: "ditax",
    name: "Ditax",
    packLabel: "Ditax",
    description: "La purée de ditax, véritable patrimoine gastronomique du Sénégal, au service de la filière locale.",
    ingredients:
      "Eau Casamançaise, purée de ditax, sucre, acidifiant acide citrique, stabilisant CMC, édulcorant sucralose.",
    nutrition: [
      { label: "Énergie", value: "56 Kcal" },
      { label: "Sucres", value: "11 g" },
      { label: "Matières grasses", value: "0,2 g" },
      { label: "Protéines", value: "0,85 g" },
      { label: "Vitamine C", value: "175 mg" },
      { label: "Potassium", value: "94 mg" },
    ],
    formats: ["1 L"],
    colors: { background: "#E6FE85", ink: "#05391D", accent: "#06753D" },
    composition: "/assets/flavours/ditax.webp",
    compositionSmall: "/assets/flavours/ditax-sm.webp",
    pack: "/assets/products/jus-ditax.webp",
    brickSide: "#51a771",
    sourceUrl: JUICE_PAGE,
  },
  {
    slug: "orange",
    name: "Orange",
    packLabel: "Nectar Orange avec pulpe",
    description: "Jus et pulpe d'orange, 50 % de fruits minimum. Idéal pour bien commencer la journée.",
    ingredients:
      "Jus d'orange, pulpe d'orange, eau Casamançaise, sucre, acidifiant acide citrique, antioxydant vitamine C.",
    fruitContent: "50 % minimum",
    nutrition: [
      { label: "Énergie", value: "60 Kcal" },
      { label: "Sucres", value: "10 g" },
      { label: "Matières grasses", value: "0,05 g" },
      { label: "Protéines", value: "0,45 g" },
      { label: "Vitamine C", value: "9,5 mg" },
      { label: "Potassium", value: "181 mg" },
    ],
    formats: ["1 L"],
    colors: { background: "#FA9F01", ink: "#05391D", accent: "#078C80" },
    composition: "/assets/flavours/orange.webp",
    compositionSmall: "/assets/flavours/orange-sm.webp",
    pack: "/assets/products/jus-orange.webp",
    brickSide: "#6ba48b",
    sourceUrl: JUICE_PAGE,
  },
  {
    slug: "bouye-gingembre",
    name: "Bouye-Gingembre",
    packLabel: "Bouye-Gingembre",
    description: "Poudre de baobab et extrait de gingembre : le bouye comme on l'aime, avec une dose d'énergie.",
    ingredients:
      "Eau Casamançaise, poudre de baobab, extrait de gingembre, sucre, acidifiant acide citrique, stabilisant CMC, antioxydant vitamine C, arôme vanille, édulcorant sucralose.",
    nutrition: [
      { label: "Énergie", value: "123 Kcal" },
      { label: "Sucres", value: "12 g" },
      { label: "Matières grasses", value: "0 g" },
      { label: "Protéines", value: "0,09 g" },
      { label: "Vitamine C", value: "130 mg" },
      { label: "Potassium", value: "234 mg" },
    ],
    formats: ["1 L"],
    colors: { background: "#AAA6DE", ink: "#05391D", accent: "#5C4F9E" },
    composition: "/assets/flavours/bouye-gingembre.webp",
    compositionSmall: "/assets/flavours/bouye-gingembre-sm.webp",
    sourceUrl: JUICE_PAGE,
  },
  {
    slug: "ananas",
    name: "Ananas",
    packLabel: "Nectar Ananas",
    description: "Jus d'ananas, 50 % de fruits minimum. Une source de bienfaits exotiques.",
    ingredients:
      "Jus d'ananas, eau Casamançaise, sucre, acidifiant acide citrique, stabilisant CMC, antioxydant vitamine C, arôme ananas.",
    fruitContent: "50 % minimum",
    nutrition: [
      { label: "Énergie", value: "55 Kcal" },
      { label: "Sucres", value: "15 g" },
      { label: "Matières grasses", value: "0,05 g" },
      { label: "Protéines", value: "0,2 g" },
      { label: "Vitamine C", value: "4,6 mg" },
      { label: "Potassium", value: "122 mg" },
    ],
    formats: ["1 L"],
    colors: { background: "#FAD745", ink: "#05391D", accent: "#0B717F" },
    composition: "/assets/flavours/ananas.webp",
    compositionSmall: "/assets/flavours/ananas-sm.webp",
    pack: "/assets/products/jus-ananas.webp",
    brickSide: "#3fa495",
    sourceUrl: JUICE_PAGE,
  },
  {
    slug: "tropical",
    name: "Tropical",
    packLabel: "Nectar Tropical",
    description: "Un cocktail multivitaminé de jus tropical, de goyave et de pulpe d'orange. 35 % de fruits minimum.",
    ingredients:
      "Eau Casamançaise, jus tropical, purée de goyave, pulpe d'orange, sucre, acidifiant acide citrique, stabilisant CMC, antioxydant vitamine C, arômes, pro-vitamine A.",
    fruitContent: "35 % minimum",
    formats: ["1 L"],
    colors: { background: "#FEBE57", ink: "#05391D", accent: "#7B4420" },
    composition: "/assets/flavours/tropical.webp",
    compositionSmall: "/assets/flavours/tropical-sm.webp",
    pack: "/assets/products/jus-tropical.webp",
    brickSide: "#b4a463",
    sourceUrl: JUICE_PAGE,
  },
  {
    slug: "mangue",
    name: "Mangue",
    packLabel: "Nectar Mangue de Casamance",
    description: "Le nectar de mangue de Casamance. Fiche détaillée en attente des informations officielles.",
    formats: ["1 L"],
    colors: { background: "#FFE45C", ink: "#05391D", accent: "#CD972A" },
    pack: "/assets/products/jus-mangue.webp",
    brickSide: "#abae60",
    sourceUrl: `${SITE}/le-jus/`,
  },
];

export const juiceRangeFacts = [
  "Des fruits issus de cultures locales, récoltés au rythme des saisons.",
  "Des partenariats avec les producteurs pour des récoltes stables et une rémunération juste.",
  "Des bouteilles 100 % recyclables.",
] as const;

export const getFlavour = (slug: string) => flavours.find((f) => f.slug === slug);
export const getWaterFormat = (slug: string) => waterFormats.find((f) => f.slug === slug);

/**
 * Composition de l'eau minérale, en mg/l, telle qu'imprimée sur l'étiquette
 * (photo de l'étiquette fournie par Majeli Connect le 27/11/2026). Ordre de l'étiquette.
 */
export const mineralComposition = {
  rows: [
    { label: "Calcium", symbol: "Ca", value: 4.08 },
    { label: "Sodium", symbol: "Na", value: 4.21 },
    { label: "Magnésium", symbol: "Mg", value: 0.39 },
    { label: "Potassium", symbol: "K", value: 0.18 },
    { label: "Chlorures", symbol: "Cl", value: 3.64 },
    { label: "Nitrates", symbol: "NO₃", value: 2.41 },
    { label: "Sulfates", symbol: "SO₄", value: 0.64 },
    { label: "Bicarbonates", symbol: "HCO₃", value: 0.18 },
  ],
  dryResidue: { label: "Résidu sec à 180 °C", value: 24.5 },
  unit: "mg/l",
  source: "Étiquette de la bouteille La Casamançaise",
} as const;

/** Nombre au format français (virgule décimale). */
export const fr = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
