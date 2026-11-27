const SITE = "https://www.casamancaise.com";

export const contact = {
  address: "Boucotte Diembéring, Ziguinchor, Sénégal",
  phones: ["+221 33 993 03 60", "+221 78 539 82 74", "+221 78 138 28 85"],
  emails: {
    general: "info@casamancaise.com",
    commercial: "commercial@casamancaise.com",
    recrutement: "recrutement@casamancaise.com",
  },
  sourceUrl: `${SITE}/contact/`,
} as const;

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/Casamancaise/" },
  { label: "Instagram", href: "https://www.instagram.com/casamancaise/" },
  { label: "TikTok", href: "https://www.tiktok.com/@casamancaise.le.jus" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/casamancaise/" },
  { label: "X", href: "https://twitter.com/casamancaise" },
] as const;

/** Faits vérifiés sur la SODECA (voir docs/source-audit.md). */
export const sodecaFacts = [
  {
    value: "2016",
    label: "La SODECA met en bouteille l'eau Casamançaise depuis 2016.",
    sourceUrl: `${SITE}/le-groupe-sodeca/`,
  },
  {
    value: "400+",
    label: "Plus de 400 emplois créés à ce jour.",
    sourceUrl: `${SITE}/la-casamancaise-eau-minerale-de-la-casamance/`,
  },
  {
    value: "40 ans",
    label: "Le plus gros investissement privé en Basse-Casamance depuis quarante ans.",
    sourceUrl: `${SITE}/le-groupe-sodeca/`,
  },
] as const;

export const milestones = [
  {
    date: "2016",
    title: "Premières bouteilles",
    text: "La Société d'Embouteillage Casamançaise produit l'eau Casamançaise à Boucotte-Village.",
    sourceUrl: `${SITE}/le-groupe-sodeca/`,
  },
  {
    date: "Octobre 2023",
    title: "À bord et au Cap Skirring",
    text: "Partenariat avec Air Sénégal pour servir la Casamançaise en vol, puis habillage de l'aéroport du Cap Skirring avec l'AIBD.",
    sourceUrl: `${SITE}/partenariat-air-senegal-x-casamancaise/`,
  },
  {
    date: "Juin 2024",
    title: "Label RSE CNP, niveau 2",
    text: "Le Conseil National du Patronat distingue la gouvernance RSE de la SODECA lors des Assises de l'Entreprise.",
    sourceUrl: `${SITE}/distinction-de-la-sodeca-label-rse-cnp-niveau-2/`,
  },
  {
    date: "Mai 2025",
    title: "Naissance de Casamançaise Le Jus",
    text: "Lancement officiel de la gamme de jus et présentation de la saveur Maad-Mangue.",
    sourceUrl: `${SITE}/soiree-de-lancement-casamancaise-le-jus/`,
  },
] as const;

export const originFacts = {
  place: "Boucotte Diembéring",
  region: "Casamance",
  lines: [
    "Puisée au cœur de la Casamance, à Boucotte Diembéring.",
    "Une source régénérée par des pluies abondantes, dans une nature préservée.",
    "Naturellement filtrée par plusieurs couches de sable fin.",
  ],
  sourceUrl: `${SITE}/la-casamancaise-eau-minerale-de-la-casamance/`,
} as const;
