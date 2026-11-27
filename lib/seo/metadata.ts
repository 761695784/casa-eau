import type { Metadata } from "next";

/**
 * Démonstration non officielle : aucune indexation.
 * Pour la production, passer DEMO_MODE à false et renseigner l'URL définitive.
 */
export const DEMO_MODE = true;
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "La Casamançaise — Naturelle comme j'aime",
    template: "%s — La Casamançaise",
  },
  description:
    "Eau minérale naturelle puisée au cœur de la Casamance, eau gazeuse et Casamançaise Le Jus. Concept de refonte non officiel.",
  applicationName: "La Casamançaise (démonstration)",
  robots: DEMO_MODE
    ? { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } }
    : { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "fr_SN",
    siteName: "La Casamançaise",
    images: [{ url: "/assets/flavours/tey-mu-neex.webp", width: 1920, height: 1080, alt: "La gamme Casamançaise Le Jus" }],
  },
};

export function pageMetadata(title: string, description: string, image?: string): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, ...(image ? { images: [{ url: image }] } : {}) },
  };
}
