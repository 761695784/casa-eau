/**
 * Articles publiés sur casamancaise.com (catégories « RSE SODECA » et « Chroniques de la SODECA »).
 * Titres et dates tels que publiés ; résumés reformulés à partir des extraits officiels.
 * Le texte intégral reste sur le site source (lien systématique).
 */
const SITE = "https://www.casamancaise.com";

export type NewsCategory = "Chroniques" | "RSE";
export type RseTheme = "Environnement" | "Engagement sociétal" | "Engagement humain" | "Développement local";

export interface Article {
  slug: string;
  title: string;
  date: string;
  category: NewsCategory;
  theme?: RseTheme;
  summary: string;
  image?: string;
  imageAlt?: string;
  sourceUrl: string;
}

const a = (
  slug: string,
  title: string,
  date: string,
  category: NewsCategory,
  summary: string,
  extra: Partial<Article> = {},
): Article => ({ slug, title, date, category, summary, sourceUrl: `${SITE}/${slug}/`, ...extra });

export const articles: Article[] = [
  // ---------- RSE SODECA
  a("don-hopital-dalal-jamm", "Don à l'hôpital Dalal Jamm", "2026-10-15", "RSE", "Les équipes de la SODECA ont remis des kits alimentaires, des vêtements, des chaussures et des jouets au service d'oncologie pédiatrique du Centre hospitalier national Dalal Jamm.", { theme: "Engagement sociétal", image: "/assets/images/rse/don-dalal-jamm.webp", imageAlt: "L'équipe SODECA en tee-shirts verts autour des dons préparés" }),
  a("memo-afterwork-du-21-aout-2026", "Mémo Afterwork du 21 août 2026", "2026-09-01", "RSE", "Un afterwork aux Jardins de l'Usine pour renforcer les liens entre collaborateurs.", { theme: "Engagement humain", image: "/assets/images/rse/afterwork.webp", imageAlt: "Buffet dressé en plein air sous les arbres" }),
  a("sodeca-au-coeur-du-projet-de-gare-routiere", "SODECA au cœur du projet de gare routière", "2026-06-09", "RSE", "Réunion de travail avec les autorités locales, les chefs de village et les acteurs concernés autour du futur projet de gare routière.", { theme: "Développement local", image: "/assets/images/rse/gare-routiere.webp", imageAlt: "Réunion avec des chefs de village autour d'une table" }),
  a("un-partenariat-fort-entre-la-sodeca-et-diembering", "Un partenariat fort entre la SODECA et Diembéring", "2026-05-23", "RSE", "La commune de Diembéring et la SODECA ont signé une convention pour la construction d'une gare routière à Cap Skirring.", { theme: "Développement local", image: "/assets/images/rse/partenariat-diembering.webp", imageAlt: "Poignée de main lors d'une signature de convention" }),
  a("ndogou-du-personnel-de-la-sodeca", "Ndogou du personnel de la SODECA", "2026-05-23", "RSE", "Le personnel s'est retrouvé autour d'un ndogou, un moment de partage pour renforcer les liens de solidarité.", { theme: "Engagement humain", image: "/assets/images/rse/ndogou-personnel.webp", imageAlt: "Table de ndogou dressée avec des produits Casamançaise" }),
  a("ditribution-deau-a-hann", "Distribution d'eau à Hann", "2026-05-23", "RSE", "Après des kits alimentaires remis aux familles du village de Hann, 1 000 bouteilles d'eau ont été offertes au quai de pêche.", { theme: "Engagement sociétal", image: "/assets/images/rse/distribution-eau-hann.webp", imageAlt: "Un collaborateur décharge des bidons d'eau d'un camion" }),
  a("la-sodeca-sengage-pour-les-meres-et-les-enfants-de-diembering", "La SODECA s'engage pour les mères et les enfants de Diembéring", "2026-05-12", "RSE", "Lancement officiel du programme Baby Box Africa, qui accompagne 50 binômes mère-enfant à Diembéring.", { theme: "Engagement sociétal" }),
  a("visite-dusine-des-etudiants-en-master-1-socioliogie-uasz", "Visite d'usine des étudiants en Master 1 Sociologie / UASZ", "2026-05-10", "RSE", "Les étudiants de l'Université Assane Seck de Ziguinchor ont visité l'usine de Boucotte-Diembéring dans le cadre d'un partenariat universitaire.", { theme: "Engagement humain", image: "/assets/images/rse/visite-uasz.webp", imageAlt: "Groupe d'étudiants en charlotte devant l'usine" }),
  a("tri-des-dechets-a-la-sodeca", "Tri des déchets à la SODECA", "2026-05-10", "RSE", "Mise en place d'un programme structuré de tri et de gestion des déchets sur l'ensemble du site.", { theme: "Environnement", image: "/assets/images/rse/tri-des-dechets.webp", imageAlt: "Cinq bacs de tri colorés" }),
  a("saint-valentin-a-la-sodeca", "Saint-Valentin à la SODECA", "2026-05-10", "RSE", "Un concours de poésie et de tenues pour stimuler la créativité des équipes.", { theme: "Engagement humain", image: "/assets/images/rse/saint-valentin.webp", imageAlt: "Le personnel en tenues rouges devant l'usine" }),
  a("celebration-du-mardi-gras-a-la-sodeca", "Célébration du Mardi Gras à la SODECA", "2026-05-10", "RSE", "Le 17 février 2026, les collaborateurs du site de Boucotte ont célébré Mardi Gras en tenues festives autour d'un goûter.", { theme: "Engagement humain" }),
  a("kits-scolaires-2025-commune-de-diembering", "Kits scolaires 2025, commune de Diembéring", "2026-05-10", "RSE", "Distribution de kits scolaires aux élèves de la commune de Diembéring, au titre de l'engagement pour l'éducation locale.", { theme: "Développement local" }),
  a("formation-chauffeur-livreur-a-la-sodeca", "Formation chauffeur-livreur à la SODECA", "2026-05-10", "RSE", "Du 20 au 24 janvier 2026, les chauffeurs ont suivi une formation à la sécurité routière et à la conduite préventive avec Mon Chauffeur Sénégal.", { theme: "Engagement humain" }),
  a("distribution-kits-ramadan-et-ndogou-geant", "Distribution kits Ramadan et ndogou géant", "2026-05-10", "RSE", "Pendant le Ramadan et le Carême, des colis alimentaires ont été remis aux collaborateurs dans tout le pays.", { theme: "Engagement humain" }),
  a("temps-forts-de-fin-dannee-engagement-social-de-la-sodeca", "Temps forts de fin d'année", "2026-05-10", "RSE", "Fête du personnel et arbre de Noël des enfants : les rendez-vous annuels des collaborateurs et de leurs familles.", { theme: "Engagement humain" }),
  a("leadership-feminin-a-la-sodeca-un-engagement-au-quotidien", "Leadership féminin à la SODECA", "2026-05-10", "RSE", "Le 24 avril 2026, 35 femmes réunies à l'hôtel Axil autour du leadership féminin.", { theme: "Engagement humain" }),
  a("randonnee-solidaire-au-cap-skirring", "Randonnée solidaire au Cap Skirring", "2025-10-29", "RSE", "Une randonnée pour sensibiliser à la prévention du cancer du sein, avec femmes, hommes et enfants.", { theme: "Engagement sociétal" }),
  a("rencontre-reseau-rse-au-cap-skiring", "Rencontre réseau RSE au Cap Skirring", "2025-07-02", "RSE", "Les 23 et 24 mai, la SODECA a accueilli des acteurs de la RSE lors de la tournée du réseau RSE Sénégal.", { theme: "Développement local" }),
  a("visite-inspirante-a-la-source", "Visite inspirante à la source !", "2025-06-04", "RSE", "Des acteurs de la RSE ont visité le forage de Diembéring, qui alimente Boucotte, le Cap et Kabrousse.", { theme: "Développement local" }),
  a("engagement-pour-la-solidarite-visite-a-la-maison-des-handicapes-de-tougouny", "Visite à la Maison des Handicapés de Tougouny", "2025-01-03", "RSE", "Une délégation de la SODECA a rendu visite à la Maison des Handicapés de Tougouny et remis de l'eau.", { theme: "Engagement sociétal" }),
  a("octobre-rose", "Octobre Rose", "2024-10-23", "RSE", "Randonnée au Cap Skirring pour sensibiliser à la prévention et au dépistage du cancer du sein.", { theme: "Engagement sociétal" }),
  a("signature-weps", "Signature des WEP's", "2024-10-22", "RSE", "La SODECA a signé les Principes d'autonomisation des femmes des Nations unies.", { theme: "Engagement humain" }),
  a("distinction-de-la-sodeca-label-rse-cnp-niveau-2", "Distinction : Label RSE CNP niveau 2", "2024-07-02", "RSE", "Label RSE du Conseil National du Patronat, niveau 2, reçu par le Directeur général Maurice Sara lors des Assises de l'Entreprise à Dakar.", { theme: "Engagement sociétal" }),
  a("le-forage-du-village-de-diembering-avec-la-collaboration-de-la-sodeca", "Le forage du village de Diembéring", "2024-03-08", "RSE", "Un forage réalisé dans le village de Diembéring grâce à un partenariat entre la SODECA et la mairie.", { theme: "Développement local" }),

  // ---------- Chroniques de la SODECA
  a("roadshow-gamou", "Roadshow Gamou", "2026-09-01", "Chroniques", "De Kaolack à Tivaouane, les équipes ont partagé des moments de communion et de convivialité avec les fidèles."),
  a("sodeca-mobilisee-pour-le-gamou", "SODECA mobilisée pour le Gamou", "2026-09-01", "Chroniques", "Une délégation conduite par le Directeur commercial s'est rendue à Tivaouane et Kaolack auprès des autorités religieuses."),
  a("sodeca-mobilisee-pour-le-grand-magal", "SODECA mobilisée pour le Grand Magal", "2026-07-15", "Chroniques", "Une présence renforcée sur le terrain pour garantir la disponibilité de l'eau et des jus."),
  a("prise-de-parole-une-formation-reussie", "Prise de parole : une formation réussie", "2026-06-08", "Chroniques", "Trois jours d'ateliers avec Baraka Gate pour améliorer la prise de parole en public."),
  a("sodeca-partenaire-du-siagro-2026", "SODECA partenaire du SIAGRO 2026", "2026-04-15", "Chroniques", "Participation au salon de l'agroalimentaire au CICAD de Diamniadio, du 9 au 11 avril.", { image: "/assets/images/rse/conference.webp", imageAlt: "Conférence de presse avec le kakémono Casamançaise" }),
  a("ndogou-sodeca", "Ndogou SODECA", "2026-03-20", "Chroniques", "Mobilisation au rond-point de Hann et à l'EMG : 2 000 ndogous distribués."),
  a("tournoi-de-football-sodeca", "Tournoi de football SODECA", "2026-02-02", "Chroniques", "Finale le dimanche 11 janvier entre l'équipe UP5 et les journaliers, sous le signe de l'esprit d'équipe."),
  a("visite-a-nos-meilleurs-distributeurs", "Visite à nos meilleurs distributeurs", "2026-01-06", "Chroniques", "En fin d'année, rencontre avec les meilleurs distributeurs et remise de présents pour leur fidélité."),
  a("fete-du-personnel-2025", "Fête du personnel 2025", "2025-12-24", "Chroniques", "Convivialité, reconnaissance et partage pour l'ensemble des collaborateurs."),
  a("roadshow-dakar", "Roadshow Dakar", "2025-11-15", "Chroniques", "Une tournée dans la région de Dakar pour rencontrer les consommateurs et leur faire découvrir les jus."),
  a("partenariat-dakar-mobilite-x-sodeca", "Partenariat Dakar Mobilité x SODECA", "2025-11-03", "Chroniques", "Une collaboration avec Dakar Mobilité pour donner à la ville une image dynamique et rafraîchissante."),
  a("visite-de-notre-partenaire-auchan", "Visite de notre partenaire Auchan", "2025-10-21", "Chroniques", "Auchan, partenaire commercial stratégique, a visité les installations et testé le système de traçabilité."),
  a("visite-officielle-de-la-sodeca-a-tivaoune-et-kaolack", "Visite officielle à Tivaouane et Kaolack", "2025-09-13", "Chroniques", "À l'occasion du Gamou, rencontre avec les Khalifes généraux et les autorités religieuses."),
  a("casamancaise-biir-thies", "Roadshow Gamou à Tivaouane et Thiès", "2025-09-08", "Chroniques", "Dans les rues de Tivaouane et de Thiès, l'équipe a présenté la Casamançaise à de nouveaux publics."),
  a("roadshow-a-touba", "Roadshow à Touba", "2025-08-19", "Chroniques", "Disponibilité des produits et dégustations de jus avec les fidèles."),
  a("visite-officielle-de-la-sodeca-a-touba", "Visite officielle de la SODECA à Touba", "2025-08-11", "Chroniques", "Avant le Magal, une délégation a été reçue par le Khalife général des Mourides."),
  a("pelerinage-marial-de-popenguine-2025", "Pèlerinage marial de Popenguine 2025", "2025-07-02", "Chroniques", "Eau et rafraîchissements pour accompagner les marcheurs du pèlerinage."),
  a("lancement-casamancaise-le-jus-caravane-mbour-saly-ngaparou", "Lancement Le Jus : caravane Mbour, Saly, Ngaparou", "2025-07-02", "Chroniques", "Du 19 mai au 5 juin, la caravane Casamançaise Le Jus est allée à la rencontre des clients de la Petite-Côte."),
  a("chez-nous-la-tabaski-rime-avec-partage-et-generosite", "Chez nous, la Tabaski rime avec partage", "2025-06-05", "Chroniques", "Une journée conviviale offerte aux collaborateurs pour la Tabaski."),
  a("soiree-de-lancement-casamancaise-le-jus", "Soirée de lancement Casamançaise Le Jus", "2025-05-13", "Chroniques", "Lancement officiel de Casamançaise Le Jus et présentation de la saveur Maad-Mangue."),
  a("un-defile-une-fierte-une-equipe-unie", "Un défilé, une fierté, une équipe unie !", "2025-04-08", "Chroniques", "La Casamançaise a défilé le 4 avril au Cap Skirring pour la fête de l'Indépendance."),
  a("ndogou-de-la-sodeca", "Ndogou de la SODECA", "2025-03-17", "Chroniques", "Le 12 mars, un ndogou au rond-point de Hann pour rassembler la communauté."),
  a("senegal-world-tennis-tour-2025", "Sénégal World Tennis Tour 2025", "2025-03-08", "Chroniques", "Du 10 au 22 février à l'Olympic Club, des joueurs de 13 à 18 ans venus de 25 pays."),
  a("forum-economie-blue", "Forum Économie bleue", "2024-11-22", "Chroniques", "Présence au forum international de l'économie bleue à Saint-Louis, les 14 et 15 novembre."),
  a("qhse", "QHSE", "2024-10-22", "Chroniques", "Lancement d'un cycle de formations internes : production, maintenance, logistique et QHSE."),
  a("vers-un-avenir-eco-responsable", "Vers un avenir éco-responsable !", "2024-10-22", "Chroniques", "Un projet pour réduire les émissions de méthane issues des déchets organiques."),
  a("magal-2024", "Magal 2024", "2024-08-23", "Chroniques", "Approvisionnement en eau pendant le Magal, via les distributeurs et le dépôt de la route de Ndamatou."),
  a("ziguinchor-celebre-la-fete-de-la-musique", "Ziguinchor célèbre la fête de la musique !", "2024-06-25", "Chroniques", "Le 21 juin, des concerts au centre culturel de Ziguinchor, avec le soutien de la Casamançaise."),
  a("la-casamancaise-sponsor-des-10km-de-dakar", "La Casamançaise sponsor des 10 km de Dakar", "2024-05-10", "Chroniques", "Aux côtés des coureurs des 10 km de Dakar."),
  a("partenariat-aibd-x-casamancaise", "Partenariat AIBD x Casamançaise", "2023-10-24", "Chroniques", "Habillage de l'aéroport du Cap Skirring, avec une cérémonie le 21 octobre 2023."),
  a("partenariat-air-senegal-x-casamancaise", "Partenariat Air Sénégal x Casamançaise", "2023-10-02", "Chroniques", "La Casamançaise servie aux passagers des vols Air Sénégal."),
  a("mawlid-2023-visite-de-la-sodeca-a-tivaouane", "Mawlid 2023 : visite de la SODECA à Tivaouane", "2023-10-01", "Chroniques", "Une délégation conduite par le Directeur commercial a été reçue à Tivaouane."),
].sort((x, y) => (x.date < y.date ? 1 : -1));

export const rseArticles = articles.filter((x) => x.category === "RSE");
export const newsArticles = articles;
export const getArticle = (slug: string) => articles.find((x) => x.slug === slug);
export const rseThemes: RseTheme[] = ["Environnement", "Engagement sociétal", "Engagement humain", "Développement local"];
