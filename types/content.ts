/** Statut de vérification d'une information affichée. */
export type Verification =
  | { status: "verified"; sourceUrl: string }
  | { status: "toValidate"; sourceUrl?: string; note: string };

export type Universe = "eau-minerale" | "eau-gazeuse" | "le-jus";

export interface WaterFormat {
  slug: string;
  universe: "eau-minerale" | "eau-gazeuse";
  name: string;
  /** Contenance affichée (ex. « 1,5 L »). */
  capacity: string;
  /** Contenance en millilitres, utile pour la jauge. */
  ml: number;
  tagline: string;
  image?: string;
  video?: string;
  poster?: string;
  verification: Verification;
}

export interface NutritionRow {
  label: string;
  value: string;
}

export interface Flavour {
  slug: string;
  name: string;
  /** Mention exacte sur l'emballage. */
  packLabel?: string;
  description: string;
  ingredients?: string;
  fruitContent?: string;
  /** Valeurs publiées pour 100 ml, unités reproduites telles que publiées. */
  nutrition?: NutritionRow[];
  formats: string[];
  colors: { background: string; ink: string; accent: string };
  /** Composition officielle (pack + fruits) recadrée de l'animation produit. */
  composition?: string;
  compositionSmall?: string;
  /** Brique détourée HD, si disponible. */
  pack?: string;
  /** Couleur des flancs du volume 3D, relevée sur le bord de l'emballage. */
  brickSide?: string;
  sourceUrl: string;
}

export interface RseAction {
  slug: string;
  title: string;
  date: string;
  category: "Environnement" | "Engagement sociétal" | "Engagement humain" | "Développement local";
  summary: string;
  image?: string;
  imageAlt?: string;
  imageMatch?: "verified" | "toValidate";
  sourceUrl: string;
}

export interface NewsItem {
  slug: string;
  title: string;
  date: string;
  summary: string;
  sourceUrl: string;
}

export interface Testimonial {
  author: string;
  platform: "Facebook" | "Instagram" | "Twitter";
  quote: string;
  sourceUrl: string;
}

export interface Partner {
  name: string;
  logo?: string;
}

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}
