/**
 * Actualités de la Casamançaise et de la SODECA.
 *
 * Modèle de contenu « prêt pour l'administration » : chaque article est un objet sérialisable
 * (titre, date, rubrique, chapô, couverture, corps en blocs, galerie, vidéo, chiffres clés).
 * Le futur back-office produira exactement ce format ; les pages passent déjà par
 * `lib/news/repository.ts`, seul fichier à brancher sur l'API le moment venu.
 *
 * Contenu : titres et dates tels que publiés sur casamancaise.com ; textes rédigés pour le concept
 * à partir des articles officiels (faits repris, formulation propre) ; photos fournies par
 * Majeli Connect depuis les articles officiels ; vidéos = vidéos YouTube intégrées aux articles officiels.
 */
const SITE = "https://www.casamancaise.com";

export type NewsCategory = "Chroniques" | "RSE";
export type RseTheme = "Environnement" | "Engagement sociétal" | "Engagement humain" | "Développement local";

export interface Media {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Video {
  provider: "youtube";
  id: string;
  title: string;
}

export type Block =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; items: string[] }
  | { type: "image"; image: Media; caption?: string };

export interface Fact {
  label: string;
  value: string;
}

export interface Article {
  slug: string;
  title: string;
  /** Date de publication (AAAA-MM-JJ). */
  date: string;
  category: NewsCategory;
  theme?: RseTheme;
  /** Chapô : une à deux phrases, affichées dans les listes et en tête d'article. */
  summary: string;
  cover?: Media;
  body: Block[];
  gallery?: Media[];
  video?: Video;
  facts?: Fact[];
  location?: string;
  sourceUrl: string;
  /** Raccourcis dérivés de `cover` (listes, en-têtes). */
  image?: string;
  imageAlt?: string;
}

type Input = Omit<Article, "sourceUrl" | "image" | "imageAlt" | "slug" | "title" | "date" | "category"> & { sourceSlug?: string };

const P = (text: string): Block => ({ type: "paragraph", text });
const H = (text: string): Block => ({ type: "heading", text });
const Q = (text: string, cite?: string): Block => ({ type: "quote", text, cite });
const L = (...items: string[]): Block => ({ type: "list", items });
const yt = (id: string, title: string): Video => ({ provider: "youtube", id, title });
/** Photo d'un article (public/assets/images/actualites/<slug>/NN.webp). */
const ph = (slug: string, n: number, width: number, height: number, alt: string): Media => ({
  src: `/assets/images/actualites/${slug}/${String(n).padStart(2, "0")}.webp`,
  alt,
  width,
  height,
});
const rse = (file: string, width: number, height: number, alt: string): Media => ({ src: `/assets/images/rse/${file}`, alt, width, height });

const a = (slug: string, title: string, date: string, category: NewsCategory, input: Input): Article => ({
  slug,
  title,
  date,
  category,
  ...input,
  sourceUrl: `${SITE}/${input.sourceSlug ?? slug}/`,
  image: input.cover?.src,
  imageAlt: input.cover?.alt,
});

// ---------------------------------------------------------------- Médias
const S_DALAL = "don-hopital-dalal-jamm";
const dalal = [
  ph(S_DALAL, 1, 1800, 1350, "L'équipe SODECA en tee-shirts verts, avec le personnel soignant, autour des dons préparés"),
  ph(S_DALAL, 2, 1350, 1800, "Une collaboratrice de la SODECA dans le hall de l'hôpital"),
  ph(S_DALAL, 3, 1350, 1800, "Une soignante en blouse aux côtés des collaboratrices, sac de dons à la main"),
  ph(S_DALAL, 4, 1350, 1800, "Déchargement des packs d'eau et des sacs de kits alimentaires devant l'hôpital"),
  ph(S_DALAL, 5, 1350, 1800, "Un collaborateur porte des sacs de dons vers l'entrée"),
  ph(S_DALAL, 6, 1350, 1800, "Les bonbonnes d'eau et les colis rassemblés à l'entrée de l'hôpital"),
  ph(S_DALAL, 7, 1350, 1800, "L'équipe avance dans un couloir du service"),
  ph(S_DALAL, 8, 1350, 1800, "Les dons acheminés sur un chariot dans le couloir"),
  ph(S_DALAL, 9, 1350, 1800, "Trois collaboratrices souriantes dans le service d'oncologie pédiatrique"),
  ph(S_DALAL, 10, 1350, 1800, "La façade du Centre hospitalier national Dalal Jamm"),
];
const S_AFTER = "memo-afterwork-du-21-aout-2026";
const afterwork = [
  ph(S_AFTER, 1, 810, 1080, "Un long buffet dressé en plein air dans les jardins de l'usine"),
  ph(S_AFTER, 2, 768, 1024, "Des collaborateurs se servent autour du buffet"),
  ph(S_AFTER, 3, 768, 1024, "Un collaborateur en polo vert dans les jardins de l'usine"),
  ph(S_AFTER, 4, 768, 1024, "Des collaboratrices souriantes pendant l'afterwork"),
  ph(S_AFTER, 5, 768, 1024, "Échanges entre collègues, dont un agent en gilet orange et un agent en tenue d'usine"),
  ph(S_AFTER, 6, 768, 1024, "Des collaboratrices devant le buffet sous les arbres"),
  ph(S_AFTER, 7, 768, 1024, "Le buffet et les collaborateurs réunis en fin de journée"),
];
const S_GARE = "sodeca-au-coeur-du-projet-de-gare-routiere";
const gare = [
  ph(S_GARE, 1, 1080, 810, "Chefs de village, élus et acteurs du transport réunis autour de la table de travail"),
  ph(S_GARE, 2, 1024, 768, "Vue d'ensemble de la salle de réunion"),
  ph(S_GARE, 3, 768, 1024, "Les représentants de la mairie et de la sous-préfecture à la table"),
  ph(S_GARE, 4, 768, 1024, "Un participant prend la parole devant l'assemblée"),
  ph(S_GARE, 5, 576, 1024, "Les échanges autour de la table, chevalets de la mairie au premier plan"),
  ph(S_GARE, 6, 1024, 768, "Les représentants de l'AIBD et de la SODECA pendant la réunion"),
];
const S_DIEMB = "un-partenariat-fort-entre-la-sodeca-et-diembering";
const diembering = [
  ph(S_DIEMB, 1, 1024, 450, "Poignée de main entre le représentant de la commune de Diembéring et la direction de la SODECA"),
  ph(S_DIEMB, 2, 1024, 768, "Les signataires installés à la table, devant les kakémonos Casamançaise"),
  ph(S_DIEMB, 3, 1024, 768, "Les deux parties face à face avant la signature"),
  ph(S_DIEMB, 4, 768, 1024, "Le représentant de la SODECA signe la convention"),
  ph(S_DIEMB, 5, 768, 1024, "Le représentant de la commune signe la convention"),
  ph(S_DIEMB, 6, 768, 1024, "Une participante à la cérémonie de signature"),
  ph(S_DIEMB, 7, 1024, 768, "Vue d'ensemble de la salle pendant la cérémonie"),
];
const S_MAGAL = "sodeca-mobilisee-pour-le-grand-magal";
const magal = [
  ph(S_MAGAL, 1, 1800, 1200, "Deux femmes en échange dans un salon, lors de la visite de la délégation à Touba"),
  ph(S_MAGAL, 2, 1024, 683, "La délégation reçue dans un salon, dotation posée au centre"),
  ph(S_MAGAL, 3, 1024, 683, "Une membre de la délégation en tenue verte, assise dans le salon"),
  ph(S_MAGAL, 4, 1024, 683, "Membres de la délégation debout à l'extérieur"),
  ph(S_MAGAL, 5, 1024, 683, "Détail : une bouteille de la Casamançaise tenue en main"),
  ph(S_MAGAL, 6, 1024, 683, "Deux membres de la délégation assis lors de la visite"),
];
const S_GAMOU = "sodeca-mobilisee-pour-le-gamou";
const gamou = [
  ph(S_GAMOU, 1, 1024, 684, "La délégation de la SODECA reçue par des autorités religieuses, dotation d'eau et de jus au centre"),
  ph(S_GAMOU, 2, 1024, 683, "Un guide religieux en boubou doré reçoit la délégation"),
  ph(S_GAMOU, 3, 1024, 684, "La délégation en audience, dons d'eau et de jus posés sur le tapis"),
  ph(S_GAMOU, 4, 1024, 684, "Packs d'eau et de jus Casamançaise réunis pour la dotation"),
  ph(S_GAMOU, 5, 1024, 684, "Échange de mains autour d'une bouteille d'eau Casamançaise"),
  ph(S_GAMOU, 6, 1024, 684, "Un jeune homme porte un coffret transparent contenant un Coran"),
];
const S_ROAD = "roadshow-gamou";
const roadGamou = [
  ph(S_ROAD, 1, 1800, 1202, "Coffret transparent aux couleurs de la Casamançaise posé sur un tapis"),
  ph(S_ROAD, 2, 1024, 684, "Un jeune homme dans la rue, un pack de jus Casamançaise posé sur une voiture"),
  ph(S_ROAD, 3, 1024, 684, "Distribution à l'arrière d'un camion Casamançaise chargé de packs d'eau"),
];

// ---------------------------------------------------------------- Articles
export const articles: Article[] = [
  // ================================================================ RSE SODECA
  a(S_DALAL, "Don à l'hôpital Dalal Jamm", "2026-10-15", "RSE", {
    theme: "Engagement sociétal",
    location: "Centre hospitalier national Dalal Jamm",
    summary:
      "Une matinée de dons au service d'oncologie pédiatrique du CHN Dalal Jamm : 65 kits alimentaires, des vêtements, des chaussures et des jouets pour les enfants hospitalisés.",
    cover: dalal[0],
    gallery: dalal.slice(1),
    facts: [
      { label: "Kits alimentaires", value: "65" },
      { label: "Service", value: "Oncologie pédiatrique" },
    ],
    body: [
      P("Dans le cadre de sa politique RSE et de ses actions en faveur de la santé, l'équipe de la SODECA a consacré une matinée au service d'oncologie pédiatrique du Centre hospitalier national Dalal Jamm."),
      P("Les collaborateurs y ont remis 65 kits alimentaires — lait, chocolat, fromage, beurre, biscuits, jus, cacao — ainsi que des vêtements, des chaussures et des jouets. Accompagnés d'eau et de jus Casamançaise, ces kits ont été distribués à tous les enfants hospitalisés dans le service."),
      P("Cette collecte est d'abord celle du personnel : elle doit tout à la générosité des collaborateurs. Leur plus belle récompense, disent-ils, reste le sourire des enfants et le soulagement des familles."),
      P("La SODECA remercie ses équipes ainsi que le personnel médical du CHN Dalal Jamm pour son accueil et son dévouement de chaque jour."),
      Q("Ensemble, cultivons la solidarité."),
    ],
  }),
  a(S_AFTER, "Mémo Afterwork du 21 août 2026", "2026-09-01", "RSE", {
    theme: "Engagement humain",
    location: "Jardins de l'usine, Boucotte",
    summary: "Le vendredi 21 août, les collaborateurs se sont retrouvés dans les jardins de l'usine pour un afterwork placé sous le signe de la cohésion.",
    cover: afterwork[0],
    gallery: afterwork.slice(1),
    facts: [
      { label: "Date", value: "21 août 2026" },
      { label: "Binômes", value: "12" },
    ],
    body: [
      P("Le vendredi 21 août 2026, les Jardins de l'usine ont accueilli un afterwork pensé pour renforcer les liens entre collaborateurs, en dehors du cadre de travail habituel."),
      H("Au programme"),
      L(
        "La révélation des « amis visibles et invisibles », avec 12 binômes formés pour l'occasion.",
        "Un petit questionnaire ludique pour faire se rencontrer les équipes.",
        "Un buffet en plein air et un moment de détente sous les arbres.",
      ),
      P("L'initiative s'inscrit dans une démarche de bien-être au travail, de partage et d'esprit d'équipe. La participation et l'enthousiasme des collaborateurs ont fait de cette fin de journée une réussite, et rappellent l'importance d'un environnement de travail fondé sur la collaboration."),
    ],
  }),
  a(S_GARE, "SODECA au cœur du projet de gare routière", "2026-06-09", "RSE", {
    theme: "Développement local",
    location: "Boucotte / Diembéring",
    summary: "Mairie, sous-préfecture, chefs de village, élus, chauffeurs, AIBD et SODECA réunis autour du projet de gare routière de Boucotte-Diembéring.",
    cover: gare[0],
    gallery: gare.slice(1),
    facts: [
      { label: "Investissement global", value: "80 millions FCFA" },
      { label: "Projet", value: "Gare routière" },
    ],
    body: [
      P("Une réunion de travail a rassemblé l'ensemble des parties prenantes du futur projet de gare routière de Boucotte-Diembéring : la Mairie, le Sous-préfet de Kabrousse, les chefs de village, les élus locaux, le responsable des chauffeurs, l'AIBD et la SODECA."),
      P("Le projet représente un investissement global de 80 millions de francs CFA. La future infrastructure doit améliorer les conditions de mobilité, renforcer la sécurité des usagers et soutenir l'activité économique locale."),
      P("La rencontre a permis de passer en revue les différentes étapes du projet et de bâtir une vision commune entre autorités administratives, responsables coutumiers, élus, acteurs du transport et entreprise — condition de sa réussite."),
    ],
  }),
  a(S_DIEMB, "Un partenariat fort entre la SODECA et Diembéring", "2026-05-23", "RSE", {
    theme: "Développement local",
    location: "Cap Skirring",
    summary: "La commune de Diembéring et la SODECA ont signé une convention pour la construction de la future gare routière de Cap Skirring.",
    cover: diembering[0],
    gallery: diembering.slice(1),
    body: [
      P("La Commune de Diembéring et la SODECA ont formalisé leur partenariat par la signature d'une convention consacrée à la construction de la future gare routière de Cap Skirring."),
      P("Ce projet structurant marque une étape importante pour la mobilité, l'accueil des voyageurs et le développement local de la commune."),
      P("À travers cet engagement, la SODECA réaffirme sa volonté de contribuer dans la durée au développement des infrastructures et au bien-être des populations de son territoire."),
    ],
  }),
  a("ndogou-du-personnel-de-la-sodeca", "Ndogou du personnel de la SODECA", "2026-05-23", "RSE", {
    theme: "Engagement humain",
    summary: "Les équipes de la SODECA réunies pour un ndogou : un moment de partage, de gratitude et de fraternité.",
    cover: rse("ndogou-personnel.webp", 476, 616, "Table de ndogou dressée avec des produits Casamançaise"),
    video: yt("0Fs_WVifAcA", "Ndogou du personnel de la SODECA"),
    body: [
      P("Le temps d'un ndogou, la rupture du jeûne, le personnel de la SODECA s'est retrouvé dans une ambiance chaleureuse, faite de sourires, d'échanges et de gratitude."),
      P("Au-delà du cadre professionnel, ce rendez-vous rappelle la fraternité et l'unité qui animent les équipes au quotidien."),
      P("La SODECA remercie l'ensemble des collaborateurs pour leur présence et leur bonne humeur."),
    ],
  }),
  a("ditribution-deau-a-hann", "Distribution d'eau à Hann", "2026-05-23", "RSE", {
    theme: "Engagement sociétal",
    location: "Quai de pêche de Hann, Dakar",
    summary: "Après des kits alimentaires remis aux familles du village de Hann, 1 000 bouteilles d'eau ont été offertes au quai de pêche.",
    cover: rse("distribution-eau-hann.webp", 1200, 1600, "Un collaborateur décharge des bidons d'eau d'un camion"),
    video: yt("lsObUuZAmwM", "Distribution d'eau à Hann"),
    facts: [{ label: "Bouteilles offertes", value: "1 000" }],
    body: [
      P("Dans le cadre de ses actions RSE, la SODECA avait remis des kits alimentaires aux familles démunies du village de Hann."),
      P("L'entreprise a prolongé cet élan solidaire par une dotation de 1 000 bouteilles d'eau, distribuées au quai de pêche de Hann."),
      P("Un geste simple de partage et de proximité, pour accompagner et soutenir les communautés qui vivent et travaillent au bord de la mer."),
    ],
  }),
  a("la-sodeca-sengage-pour-les-meres-et-les-enfants-de-diembering", "La SODECA s'engage pour les mères et les enfants de Diembéring", "2026-05-12", "RSE", {
    theme: "Engagement sociétal",
    location: "Diembéring, département d'Oussouye",
    summary: "La SODECA a accueilli le lancement officiel du programme Baby Box Africa, qui accompagnera 50 binômes mère-enfant pendant les mille premiers jours.",
    video: yt("hh-9A2aAHys", "Lancement de Baby Box Africa à Diembéring"),
    facts: [
      { label: "Binômes mère-enfant", value: "50" },
      { label: "Femmes accompagnées", value: "50" },
      { label: "Jusqu'en", value: "2028" },
    ],
    body: [
      P("Partenaire engagé au cœur des communautés, la SODECA a accueilli dans ses locaux le lancement officiel du programme Baby Box Africa dans la commune de Diembéring, département d'Oussouye."),
      P("Porté par Sokhna Ka, le programme accompagnera 50 couples mère-enfant pendant les mille premiers jours, de la grossesse jusqu'aux deux ans de l'enfant, grâce à un suivi médical, nutritionnel et social complet."),
      P("En parallèle, 50 femmes bénéficieront d'un parcours consacré au leadership féminin et à l'entrepreneuriat."),
      H("Pourquoi la Casamance"),
      P("La Casamance devient la cinquième zone d'intervention du programme au Sénégal. Dans le district sanitaire d'Oussouye, les taux de malnutrition aiguë modérée restent préoccupants."),
      P("Pour la SODECA, ce projet, prévu jusqu'en 2028, s'inscrit pleinement dans sa politique de responsabilité sociétale : soutenir les femmes, protéger les enfants et contribuer durablement au développement des communautés locales."),
    ],
  }),
  a("visite-dusine-des-etudiants-en-master-1-socioliogie-uasz", "Visite d'usine des étudiants en Master 1 Sociologie / UASZ", "2026-05-10", "RSE", {
    theme: "Engagement humain",
    location: "Boucotte-Diembéring",
    summary: "Le 26 février 2026, des étudiants de Master 1 Sociologie de l'Université Assane Seck de Ziguinchor ont découvert l'usine de Boucotte-Diembéring.",
    cover: rse("visite-uasz.webp", 1080, 810, "Groupe d'étudiants en charlotte devant l'usine"),
    facts: [{ label: "Date de la visite", value: "26 février 2026" }],
    body: [
      P("Le 26 février 2026, la SODECA a reçu sur son site de Boucotte-Diembéring des étudiants de Master 1 Sociologie de l'Université Assane Seck de Ziguinchor (UASZ)."),
      P("Cette visite d'étude s'inscrit dans le partenariat entre l'entreprise et l'université, et dans les engagements RSE de la SODECA. Elle visait à faire découvrir ses missions, son fonctionnement et son rôle dans l'accompagnement des initiatives locales."),
      P("Après une présentation de l'historique de l'entreprise, de ses principaux programmes et de ses actions auprès des communautés, les étudiants ont échangé avec les équipes sur les réalités du terrain, les défis rencontrés et les perspectives d'intervention dans le domaine social."),
      P("Une rencontre placée sous le signe de l'apprentissage et du partage d'expérience, pour relier la théorie à la pratique professionnelle."),
    ],
  }),
  a("tri-des-dechets-a-la-sodeca", "Tri des déchets à la SODECA", "2026-05-10", "RSE", {
    theme: "Environnement",
    summary: "Une démarche structurée de tri et de gestion des déchets est en place sur l'ensemble du site de la SODECA.",
    cover: rse("tri-des-dechets.webp", 593, 461, "Cinq bacs de tri colorés"),
    body: [
      P("Dans le cadre de sa politique environnementale, la SODECA a déployé une démarche structurée de tri et de gestion des déchets sur l'ensemble de son site."),
      H("Les objectifs"),
      L(
        "Réduire l'impact environnemental de l'activité.",
        "Favoriser la valorisation et le recyclage des déchets.",
        "Assurer la conformité avec la réglementation en vigueur.",
        "Sensibiliser l'ensemble du personnel aux bonnes pratiques.",
      ),
      H("Comment ça marche"),
      P("Les déchets sont séparés par flux — recyclables, non recyclables et déchets spécifiques — grâce à des équipements dédiés et une signalétique claire. Les fûts de purée de fruits sont pris en charge par une filière de recyclage spécialisée."),
      P("Les consignes, formalisées avec le service QHSE, sont rappelées par des supports visuels, lors des briefings et par une vidéo diffusée sur les écrans de communication interne."),
    ],
  }),
  a("saint-valentin-a-la-sodeca", "Saint-Valentin à la SODECA", "2026-05-10", "RSE", {
    theme: "Engagement humain",
    summary: "Le 13 février 2026, un double concours — poésie et tenues — pour célébrer la créativité et la convivialité des équipes.",
    cover: rse("saint-valentin.webp", 1080, 810, "Le personnel en tenues rouges devant l'usine"),
    body: [
      P("À l'occasion de la Saint-Valentin, la SODECA a organisé le vendredi 13 février 2026 un double concours pour célébrer la créativité et la convivialité au sein de ses équipes."),
      H("Le concours de poésie"),
      P("Les collaborateurs étaient invités à écrire un texte sur l'amour, l'amitié ou la solidarité. Un vote en ligne a désigné le meilleur poème, dont l'auteur a reçu une récompense symbolique."),
      H("Le concours de tenues"),
      P("Rouge, rose, blanc ou tenue créative sur le thème de l'amour : un prix a récompensé la tenue la plus originale."),
      P("Deux activités simples pour renforcer la cohésion d'équipe dans une ambiance festive."),
    ],
  }),
  a("celebration-du-mardi-gras-a-la-sodeca", "Célébration du Mardi Gras à la SODECA", "2026-05-10", "RSE", {
    theme: "Engagement humain",
    location: "Site de Boucotte",
    summary: "Le 17 février 2026, les collaborateurs du site de Boucotte ont célébré Mardi Gras en tenues festives, autour d'une collation.",
    body: [
      P("Pour renforcer la cohésion et la convivialité au sein de l'entreprise, la SODECA a célébré Mardi Gras le 17 février 2026 sur son site de Boucotte."),
      P("Chacun était libre de venir dans l'esprit de la fête : déguisement traditionnel, tenue sobrement festive ou touche d'humour. Un moment de partage autour d'une collation a réuni les équipes, dans le respect du cadre professionnel."),
      P("La participation de tous a fait de cette journée un moment agréable et fédérateur."),
    ],
  }),
  a("kits-scolaires-2025-commune-de-diembering", "Kits scolaires 2025, commune de Diembéring", "2026-05-10", "RSE", {
    theme: "Développement local",
    location: "Commune de Diembéring",
    summary: "Avec la Fondation Club Med et la commune de Diembéring, 6 000 élèves de 42 écoles ont reçu leurs kits scolaires.",
    facts: [
      { label: "Élèves", value: "6 000" },
      { label: "Établissements", value: "42" },
      { label: "Écoles primaires", value: "25" },
      { label: "Écoles maternelles", value: "17" },
    ],
    body: [
      P("La remise des kits scolaires 2025 traduit l'engagement de la SODECA en faveur de l'éducation locale. L'opération a été menée avec la Fondation Club Med et la Commune de Diembéring."),
      P("Au total, 6 000 élèves du primaire et de la maternelle en ont bénéficié, dans 42 établissements de la commune : 25 écoles primaires et 17 écoles maternelles."),
      P("La distribution s'est déroulée en présence des représentants de la Mairie, de la Fondation Club Med, de la SODECA, des enseignants et des parents d'élèves. La préparation des kits et la logistique ont été assurées par Casamasanté, partenaire du projet depuis ses débuts."),
      P("Objectif : faciliter l'apprentissage, encourager la persévérance scolaire et soutenir le développement local par l'éducation. Le service RSE suivra l'impact de l'opération et identifiera de nouvelles pistes de soutien."),
    ],
  }),
  a("formation-chauffeur-livreur-a-la-sodeca", "Formation chauffeur-livreur à la SODECA", "2026-05-10", "RSE", {
    theme: "Engagement humain",
    location: "Locaux de la SODECA, Dakar",
    summary: "Du 20 au 24 janvier 2026, les chauffeurs-livreurs ont suivi une formation à la sécurité routière et à la conduite préventive.",
    facts: [{ label: "Durée", value: "5 jours" }],
    body: [
      P("Du 20 au 24 janvier 2026, la SODECA a réuni ses chauffeurs-livreurs dans ses locaux de Dakar pour une formation animée par Mon Chauffeur Sénégal."),
      H("Cinq modules"),
      L("La sécurité routière.", "La mécanique et l'entretien des véhicules.", "La conduite préventive.", "Les gestes de premiers secours.", "Le code de bonne conduite et de tenue."),
      P("Ce dernier module rappelle que les chauffeurs-livreurs sont, chaque jour, les ambassadeurs de la SODECA auprès des clients."),
      P("À l'issue de la formation, les participants ont mesuré la rigueur et le professionnalisme attendus dans leur fonction. Développer les compétences reste un pilier de la politique RH de l'entreprise."),
    ],
  }),
  a("distribution-kits-ramadan-et-ndogou-geant", "Distribution kits Ramadan et ndogou géant", "2026-05-10", "RSE", {
    theme: "Engagement humain",
    summary: "Pendant le Ramadan et le Carême, des colis alimentaires ont été remis aux collaborateurs dans tout le pays, et des repas partagés à Dakar et à Boucotte.",
    body: [
      P("Pendant le Ramadan et le Carême, la SODECA a distribué des colis alimentaires à ses employés dans tout le pays, pour alléger leurs charges pendant cette période de dévotion."),
      P("L'entreprise a également organisé des repas communautaires à Dakar et à Boucotte pour la rupture du jeûne, en réunissant partenaires et riverains dans un esprit de fraternité."),
      P("Une manière de réaffirmer les valeurs de solidarité et d'entraide qui unissent la maison."),
    ],
  }),
  a("temps-forts-de-fin-dannee-engagement-social-de-la-sodeca", "Temps forts de fin d'année", "2026-05-10", "RSE", {
    theme: "Engagement humain",
    summary: "Fête de fin d'année du personnel et arbre de Noël des enfants : les rendez-vous annuels des collaborateurs et de leurs familles.",
    body: [
      P("Chaque année, la SODECA donne rendez-vous à ses collaborateurs et à leurs familles pour deux temps forts : la fête de fin d'année du personnel et l'arbre de Noël des enfants."),
      P("La fête de fin d'année clôt l'exercice dans un esprit de reconnaissance collective et d'échanges. L'arbre de Noël, lui, offre aux enfants du personnel un moment festif et symbolique."),
      P("Ces rendez-vous valorisent l'engagement des équipes, renforcent les liens et témoignent de l'attention portée au bien-être des collaborateurs et à la qualité du dialogue social."),
    ],
  }),
  a("leadership-feminin-a-la-sodeca-un-engagement-au-quotidien", "Leadership féminin à la SODECA", "2026-05-10", "RSE", {
    theme: "Engagement humain",
    location: "Axil Hotel",
    summary: "Le 24 avril 2026, 35 femmes leaders de la SODECA réunies autour du « leadership cyclique ».",
    facts: [
      { label: "Participantes", value: "35" },
      { label: "Date", value: "24 avril 2026" },
    ],
    body: [
      P("Le vendredi 24 avril 2026, la SODECA a réuni 35 femmes leaders à l'Axil Hotel pour un atelier consacré au « leadership cyclique », animé par la coach Valérie Renard."),
      P("Un atelier constructif, nourri d'échanges riches et passionnés entre collaboratrices."),
      P("Pour la SODECA, le leadership féminin se cultive au quotidien, bien au-delà du 8 mars : l'entreprise entend poursuivre la construction d'une culture inclusive, où chaque femme dispose des clés pour progresser."),
    ],
  }),
  a("randonnee-solidaire-au-cap-skirring", "Randonnée solidaire au Cap Skirring", "2025-10-29", "RSE", {
    theme: "Engagement sociétal",
    location: "Cap Skirring",
    summary: "Femmes, hommes et enfants ont marché ensemble au Cap Skirring pour sensibiliser à la prévention du cancer du sein.",
    body: [
      P("Mobilisée contre le cancer du sein, la SODECA a organisé une randonnée pédestre au Cap Skirring. Femmes, hommes et enfants ont marché ensemble pour sensibiliser et encourager la prévention."),
      P("Dans ce combat, chaque participation compte. La SODECA remercie toutes celles et ceux qui ont rejoint cette marche pleine d'énergie, de solidarité et d'espoir, et poursuit son engagement pour faire reculer la maladie."),
    ],
  }),
  a("rencontre-reseau-rse-au-cap-skiring", "Rencontre réseau RSE au Cap Skirring", "2025-07-02", "RSE", {
    theme: "Développement local",
    location: "Cap Skirring et Diembéring",
    summary: "Les 23 et 24 mai, la SODECA a accueilli des acteurs de la RSE dans le cadre de la tournée du réseau RSE Sénégal.",
    video: yt("ANXKtaUSXvk", "Rencontre réseau RSE au Cap Skirring"),
    body: [
      P("Les 23 et 24 mai, dans le cadre de la tournée du réseau RSE Sénégal, la SODECA a accueilli plusieurs acteurs engagés venus découvrir son ancrage local et l'impact de ses projets."),
      P("Au programme : la visite du forage de Diembéring, puis celle du forage communal qui alimente Boucotte, le Cap et Kabrousse."),
      P("Deux étapes qui ont nourri un échange authentique sur l'accès à l'eau, et illustré l'engagement quotidien de l'entreprise aux côtés des communautés."),
    ],
  }),
  a("visite-inspirante-a-la-source", "Visite inspirante à la source !", "2025-06-04", "RSE", {
    theme: "Développement local",
    location: "Diembéring",
    summary: "Des acteurs de la RSE ont visité le forage communal de Diembéring, qui alimente Boucotte, le Cap et Kabrousse.",
    video: yt("RC38noNZ1C0", "Visite à la source"),
    body: [
      P("Les 23 et 24 mai, lors de la tournée du réseau RSE Sénégal, la SODECA a reçu des acteurs engagés venus découvrir ses projets structurants."),
      P("Point d'orgue de la visite : le forage communal de Diembéring, qui alimente Boucotte, le Cap et Kabrousse."),
      P("L'occasion de partager l'engagement de l'entreprise pour un accès durable à l'eau dans la région, et les actions menées au plus près des communautés."),
    ],
  }),
  a("engagement-pour-la-solidarite-visite-a-la-maison-des-handicapes-de-tougouny", "Visite à la Maison des Handicapés de Tougouny", "2025-01-03", "RSE", {
    theme: "Engagement sociétal",
    location: "Tougouny",
    summary: "Une délégation de la SODECA a remis de l'eau et des filtres à la Maison des Handicapés de Tougouny.",
    body: [
      P("Dans le cadre de son engagement RSE, une délégation de la SODECA s'est rendue à la Maison des Handicapés de Tougouny."),
      P("Elle y a remis une dotation en eau ainsi que des filtres, pour améliorer les conditions de vie des résidents."),
      P("Un geste de plus pour un monde plus solidaire et responsable."),
      Q("Casamançaise, ndoxu reew mi !"),
    ],
  }),
  a("octobre-rose", "Octobre Rose", "2024-10-23", "RSE", {
    theme: "Engagement sociétal",
    location: "Cap Skirring",
    summary: "Une randonnée au Cap Skirring pour sensibiliser à la prévention et au dépistage du cancer du sein.",
    body: [
      P("Pour Octobre Rose, la SODECA a organisé une randonnée pédestre au Cap Skirring. Hommes, femmes et enfants ont marché ensemble autour d'une cause qui lui tient à cœur : la lutte contre le cancer du sein."),
      P("Les participants ont sensibilisé la communauté à l'importance de la prévention et du dépistage."),
      P("Merci à toutes et à tous pour leur engagement : la mobilisation continue."),
    ],
  }),
  a("signature-weps", "Signature des WEP's", "2024-10-22", "RSE", {
    theme: "Engagement humain",
    summary: "La SODECA a signé les Principes d'autonomisation des femmes (WEP's) d'ONU Femmes.",
    body: [
      P("La SODECA a signé les Women's Empowerment Principles (WEP's) d'ONU Femmes, cadre de référence pour l'autonomisation des femmes et l'égalité des genres."),
      P("Ces principes serviront de base pour renforcer les politiques internes et les pratiques professionnelles de l'entreprise."),
      P("En les adoptant, la SODECA s'engage à créer un environnement de travail inclusif et à garantir des opportunités équitables pour toutes et tous."),
    ],
  }),
  a("distinction-de-la-sodeca-label-rse-cnp-niveau-2", "Distinction : Label RSE CNP niveau 2", "2024-07-02", "RSE", {
    theme: "Engagement sociétal",
    location: "Dakar",
    summary: "Le Label RSE du Conseil National du Patronat, niveau 2, remis au Directeur général Maurice Sara lors des Assises de l'Entreprise.",
    facts: [
      { label: "Distinction", value: "Label RSE CNP niveau 2" },
      { label: "Remise", value: "27 juin 2024" },
    ],
    body: [
      P("Le 27 juin 2024, lors des Assises de l'Entreprise organisées à Dakar par le Conseil National du Patronat (CNP) du Sénégal, la SODECA a reçu le Label RSE CNP niveau 2, remis à son Directeur général, Maurice Sara."),
      P("Cette distinction salue les progrès accomplis dans la gouvernance RSE de l'entreprise et l'impact positif de ses actions et de ses projets."),
      P("Elle témoigne de son engagement pour une contribution durable au développement socio-économique du Sénégal, et l'encourage à aller plus loin, avec ses partenaires, pour intégrer durabilité et éthique dans toutes ses opérations."),
    ],
  }),
  a("le-forage-du-village-de-diembering-avec-la-collaboration-de-la-sodeca", "Le forage du village de Diembéring", "2024-03-08", "RSE", {
    theme: "Développement local",
    location: "Diembéring",
    summary: "Un forage réalisé dans le village de Diembéring grâce à la collaboration entre la SODECA et la mairie, inauguré le 24 février 2024.",
    facts: [{ label: "Inauguration", value: "24 février 2024" }],
    body: [
      P("Fruit de la collaboration entre la SODECA et la mairie, un forage a été réalisé dans le village de Diembéring."),
      P("Il a été inauguré le 24 février 2024 par le maire, Léopold Abba Diatta, et par le Président Directeur Général de la SODECA, Maurice Sara."),
      P("Une avancée importante pour l'accès de la communauté à l'eau potable, et une illustration du rôle de l'entreprise dans le développement local."),
    ],
  }),

  // ================================================================ Chroniques de la SODECA
  a(S_ROAD, "Roadshow Gamou", "2026-09-01", "Chroniques", {
    location: "De Kaolack à Tivaouane",
    summary: "De Kaolack à Tivaouane, les équipes ont partagé des moments de communion et de convivialité avec les fidèles du Gamou.",
    cover: roadGamou[0],
    gallery: roadGamou.slice(1),
    video: yt("PUhjpYkB3Lo", "Roadshow Gamou"),
    body: [
      P("À l'occasion du Gamou, les équipes de la Casamançaise ont pris la route, de Kaolack à Tivaouane, pour aller à la rencontre des communautés."),
      P("Une tournée de proximité, faite de communion, de partage et de convivialité — ce qui fait la richesse de ce grand rendez-vous religieux."),
      P("Merci à toutes celles et à tous ceux qui ont accueilli les équipes et partagé ces instants."),
    ],
  }),
  a(S_GAMOU, "SODECA mobilisée pour le Gamou", "2026-09-01", "Chroniques", {
    location: "Tivaouane et Kaolack",
    summary: "Une délégation conduite par la Directrice commerciale s'est rendue à Tivaouane et Kaolack, avec une dotation en eau et en jus.",
    cover: gamou[0],
    gallery: gamou.slice(1),
    video: yt("xVwndFBDwQ0", "SODECA mobilisée pour le Gamou"),
    body: [
      P("À l'occasion du Gamou, la SODECA réaffirme son engagement aux côtés des communautés religieuses du Sénégal."),
      P("Une délégation conduite par sa Directrice commerciale s'est rendue à Tivaouane et à Kaolack pour rencontrer les autorités religieuses et leur remettre une dotation en eau et en jus."),
      P("Une manière concrète d'accompagner les grands moments de communion, de partage et de solidarité qui rythment la vie du pays."),
    ],
  }),
  a(S_MAGAL, "SODECA mobilisée pour le Grand Magal", "2026-07-15", "Chroniques", {
    location: "Touba",
    summary: "Présence renforcée sur le terrain pour garantir l'eau et les jus à Touba, et visite officielle auprès du Khalife général des Mourides.",
    cover: magal[0],
    gallery: magal.slice(1),
    video: yt("un5CmNq58LI", "SODECA mobilisée pour le Grand Magal"),
    body: [
      P("À l'approche du Grand Magal, la SODECA a intensifié sa présence sur le terrain pour garantir la disponibilité de ses produits et un approvisionnement optimal en eau et en jus dans toute la ville de Touba."),
      P("Une délégation de la Casamançaise a effectué une visite officielle auprès du Khalife général des Mourides, Serigne Mountakha Mbacké. Elle a également été reçue par son épouse, Sokhna Baly Mbacké, et par le porte-parole du Khalife, Serigne Bassirou Mbacké Abdou Khadre."),
    ],
  }),
  a("prise-de-parole-une-formation-reussie", "Prise de parole : une formation réussie", "2026-06-08", "Chroniques", {
    summary: "Trois jours d'ateliers avec Baraka Gate pour gagner en aisance et en confiance face à un auditoire.",
    cover: ph("prise-de-parole-une-formation-reussie", 1, 1800, 1350, "Les participants à la formation posent, diplôme en main, dans les locaux de la SODECA"),
    facts: [
      { label: "Durée", value: "3 jours" },
      { label: "Pitcheurs distingués", value: "3" },
    ],
    body: [
      P("Des collaborateurs de la SODECA ont suivi une formation de trois jours à la prise de parole en public, aux côtés de Baraka Gate."),
      P("Ateliers pratiques, exercices de pitch, mises en situation : le programme visait à développer l'aisance, la force de persuasion et la confiance face à un auditoire."),
      P("La formation s'est conclue par une séance de restitution riche en émotions. Tous les participants ont reçu leur diplôme, et trois pitcheurs ont été distingués pour la qualité de leur prestation."),
      P("La performance collective passe aussi par les compétences humaines : investir dans les collaborateurs, c'est préparer l'avenir et valoriser les talents du quotidien."),
    ],
  }),
  a("sodeca-partenaire-du-siagro-2026", "SODECA partenaire du SIAGRO 2026", "2026-04-15", "Chroniques", {
    location: "CICAD, Diamniadio",
    summary: "Du 9 au 11 avril, la SODECA a participé au SIAGRO, le salon des acteurs de l'agroalimentaire, au CICAD de Diamniadio.",
    cover: ph("sodeca-partenaire-du-siagro-2026", 1, 1270, 712, "L'équipe de la SODECA sur le stand La Casamançaise au SIAGRO"),
    video: yt("9dovorv_xi8", "SODECA au SIAGRO 2026"),
    facts: [{ label: "Dates", value: "9 au 11 avril 2026" }],
    body: [
      P("Du 9 au 11 avril, la SODECA a participé au SIAGRO, au CICAD de Diamniadio — un rendez-vous incontournable des acteurs de l'agroalimentaire en Afrique de l'Ouest."),
      P("Cette édition a permis de valoriser le savoir-faire de l'entreprise, de promouvoir la transformation locale et d'échanger avec des partenaires, des professionnels et des visiteurs engagés dans le développement du secteur."),
      P("Merci aux visiteurs, partenaires et organisateurs pour la qualité des échanges. Continuons ensemble à valoriser le potentiel agroalimentaire sénégalais."),
    ],
  }),
  a("ndogou-sodeca", "Ndogou SODECA", "2026-03-20", "Chroniques", {
    location: "Rond-point de Hann et EMG, Dakar",
    summary: "Cette année encore, 2 000 ndogous distribués au rond-point de Hann et à l'EMG.",
    video: yt("IAjVGFpTGUA", "Ndogou SODECA 2026"),
    facts: [{ label: "Ndogous distribués", value: "2 000" }],
    body: [
      P("Cette année encore, la SODECA s'est mobilisée au rond-point de Hann et à l'EMG pour partager la rupture du jeûne avec sa communauté."),
      P("Au total, 2 000 ndogous ont été distribués, dans un esprit de solidarité, de générosité et de joie partagée."),
      P("Merci à toutes les équipes et à toutes les personnes présentes pour ces instants précieux."),
    ],
  }),
  a("tournoi-de-football-sodeca", "Tournoi de football SODECA", "2026-02-02", "Chroniques", {
    summary: "Finale le dimanche 11 janvier entre l'équipe UP5 et les journaliers, victorieux, sous le signe de l'esprit d'équipe.",
    body: [
      P("Le dimanche 11 janvier, la finale du tournoi de football de la SODECA a opposé l'équipe UP5 à celle des journaliers."),
      P("Engagement et passion des deux côtés : au-delà du score, un vrai moment de partage et de cohésion autour des valeurs du sport."),
      P("La victoire revient aux journaliers. Bravo à eux, et à tous les participants."),
    ],
  }),
  a("visite-a-nos-meilleurs-distributeurs", "Visite à nos meilleurs distributeurs", "2026-01-06", "Chroniques", {
    summary: "En fin d'année, la SODECA est allée à la rencontre de ses meilleurs distributeurs pour saluer leur fidélité.",
    body: [
      P("Le succès de la SODECA se construit avec ses partenaires. En cette fin d'année, l'entreprise a donc tenu à rendre visite à ses meilleurs distributeurs."),
      P("Des moments d'échange, accompagnés de cadeaux, pour remercier chacun de sa fidélité et de son engagement à ses côtés."),
    ],
  }),
  a("fete-du-personnel-2025", "Fête du personnel 2025", "2025-12-24", "Chroniques", {
    location: "Dakar et Cap Skirring",
    summary: "Prises de parole, distinctions et animations : les équipes de Dakar et de Cap Skirring à l'honneur.",
    body: [
      P("Les fêtes du personnel 2025 ont réuni l'ensemble des collaborateurs de la SODECA et mis à l'honneur les équipes des bureaux de Dakar et de Cap Skirring."),
      P("Au programme : des prises de parole inspirantes, des distinctions saluant l'engagement et le professionnalisme, des animations festives et des moments de détente."),
      P("Une ambiance chaleureuse qui a renforcé les liens entre les équipes autour des valeurs d'unité, de solidarité et d'excellence. Merci à tous les collaborateurs, et aux équipes mobilisées pour l'organisation."),
    ],
  }),
  a("roadshow-dakar", "Roadshow Dakar", "2025-11-15", "Chroniques", {
    location: "Région de Dakar",
    summary: "La tournée terrain continue dans les quartiers de Dakar, à la rencontre des consommateurs.",
    cover: ph("roadshow-dakar", 1, 1800, 1200, "Une carte Casamançaise Le Jus « Tout simplement jus » tenue en main dans la rue"),
    video: yt("JwAU7J5E8vg", "Roadshow Dakar"),
    body: [
      P("La grande tournée terrain de la SODECA se poursuit. Cette étape a parcouru les quartiers de la région de Dakar."),
      P("Objectif : rencontrer directement les consommateurs, leur présenter les jus et l'eau de la marque et partager un moment de proximité. À chaque arrêt, les visiteurs ont goûté, donné leur avis et posé leurs questions."),
      P("Des échanges directs, au plus près du quotidien des clients — et ce n'est pas fini : rendez-vous aux prochaines étapes."),
    ],
  }),
  a("partenariat-dakar-mobilite-x-sodeca", "Partenariat Dakar Mobilité x SODECA", "2025-11-03", "Chroniques", {
    location: "Dakar",
    summary: "Une nouvelle collaboration avec Dakar Mobilité pour donner à la ville une image dynamique et rafraîchissante.",
    video: yt("kvaw0519zaw", "Partenariat Dakar Mobilité x SODECA"),
    body: [
      P("Dakar Mobilité et la SODECA annoncent une nouvelle collaboration."),
      P("L'ambition : donner à la ville une image dynamique et rafraîchissante. Une belle surprise est promise pour bientôt."),
    ],
  }),
  a("visite-de-notre-partenaire-auchan", "Visite de notre partenaire Auchan", "2025-10-21", "Chroniques", {
    summary: "Auchan, partenaire commercial stratégique, a examiné le système qualité et testé la traçabilité de la SODECA.",
    body: [
      P("Auchan, l'un des partenaires commerciaux stratégiques de la SODECA, a visité ses installations."),
      H("Au programme"),
      L(
        "Des tests de traçabilité ascendante et descendante.",
        "La révision de l'ensemble des procédures et la mise à jour de la cartographie des processus.",
        "L'examen des diagrammes de fabrication.",
        "La vérification des PRPO et des CCP, et l'évaluation du système HACCP.",
        "Un point détaillé sur les indicateurs de performance.",
      ),
      P("Une visite qui confirme la volonté de la SODECA de progresser en continu, vers l'excellence opérationnelle."),
    ],
  }),
  a("visite-officielle-de-la-sodeca-a-tivaoune-et-kaolack", "Visite officielle à Tivaouane et Kaolack", "2025-09-13", "Chroniques", {
    location: "Tivaouane et Kaolack",
    summary: "À l'occasion du Gamou, la délégation de la SODECA a rencontré les Khalifes généraux et les autorités religieuses.",
    video: yt("-lJX2uViT1g", "Gamou 2025 - Tivaouane et Kaolack"),
    body: [
      P("Chaque année, à l'occasion du Gamou, la SODECA effectue des visites officielles qui traduisent son attachement aux traditions, à la spiritualité et au partage."),
      P("Cette année, la délégation s'est rendue dans les villes saintes de Tivaouane et de Kaolack, où elle a rencontré plusieurs Khalifes généraux et autorités religieuses."),
      P("L'occasion de participer à cet événement majeur et de réaffirmer la proximité de l'entreprise avec la communauté."),
    ],
  }),
  a("casamancaise-biir-thies", "Roadshow Gamou à Tivaouane et Thiès", "2025-09-08", "Chroniques", {
    location: "Tivaouane et Thiès",
    summary: "Dans les rues de Tivaouane et de Thiès, l'équipe a présenté la Casamançaise à de nouveaux publics.",
    video: yt("1VQhaEawjL0", "Casamançaise à Thiès"),
    body: [
      P("À l'occasion du Gamou, l'équipe de la Casamançaise a parcouru les rues de Tivaouane et de Thiès à la rencontre de ses consommateurs."),
      P("Des moments de convivialité partagés, et de nouvelles personnes curieuses de découvrir la marque."),
      Q("Lou neexone !"),
    ],
  }),
  a("roadshow-a-touba", "Roadshow à Touba", "2025-08-19", "Chroniques", {
    location: "Touba",
    summary: "À Touba, pour le Magal : disponibilité des produits et dégustations de jus avec les fidèles.",
    video: yt("Ob2f4WXDRAI", "Roadshow Magal 2025"),
    body: [
      P("Pour le Magal, l'équipe de la Casamançaise a reçu un accueil très chaleureux à Touba."),
      P("Les commerciaux ont sillonné la ville pour assurer la disponibilité des produits et ont organisé des dégustations de jus avec des clients fidèles et des habitants."),
      P("Des instants de proximité et de partage, dans l'esprit du Magal."),
    ],
  }),
  a("visite-officielle-de-la-sodeca-a-touba", "Visite officielle de la SODECA à Touba", "2025-08-11", "Chroniques", {
    location: "Touba",
    summary: "Avant le Magal, une délégation a été reçue par le Khalife général des Mourides, Serigne Mountakha Mbacké.",
    video: yt("ulYWhggySOE", "Magal 2025"),
    body: [
      P("Dans le cadre des préparatifs du Magal, une délégation de la SODECA s'est rendue à Touba."),
      P("Elle a été chaleureusement accueillie par le Khalife général des Mourides, Serigne Mountakha Mbacké, en présence de son épouse, Sokhna Baly Mbacké, et de son porte-parole, Serigne Bassirou Mbacké Abdou Khadre."),
      P("Un honneur pour toute l'équipe."),
    ],
  }),
  a("pelerinage-marial-de-popenguine-2025", "Pèlerinage marial de Popenguine 2025", "2025-07-02", "Chroniques", {
    location: "Popenguine",
    summary: "De l'eau et de la fraîcheur pour accompagner les marcheurs du pèlerinage, pas à pas.",
    video: yt("EfLZzotDhiw", "Pèlerinage marial de Popenguine 2025"),
    body: [
      P("Malgré la chaleur et l'effort, la Casamançaise était aux côtés des marcheurs du pèlerinage marial de Popenguine 2025, avec de l'eau, de la fraîcheur et du réconfort tout au long du parcours."),
      P("Merci aux pèlerins pour leur force, leur foi et leurs sourires."),
      Q("Sur le chemin de la foi, chaque geste compte."),
    ],
  }),
  a("lancement-casamancaise-le-jus-caravane-mbour-saly-ngaparou", "Lancement Le Jus : caravane Mbour, Saly, Ngaparou", "2025-07-02", "Chroniques", {
    location: "Mbour, Saly, Ngaparou",
    summary: "Du 19 mai au 5 juin, la caravane Casamançaise Le Jus est allée à la rencontre des Casalovers de la Petite-Côte.",
    video: yt("hAdW_cpj4N4", "Caravane Casamançaise Le Jus"),
    facts: [{ label: "Dates", value: "19 mai au 5 juin 2025" }],
    body: [
      P("Du 19 mai au 5 juin, la caravane Casamançaise Le Jus a sillonné Mbour, Saly et Ngaparou pour faire découvrir ses jus aux saveurs locales et classiques."),
      P("Dégustations, échanges et beaucoup de sourires : une ambiance de fête à chaque étape. Merci à toutes celles et à tous ceux qui ont partagé ces moments."),
    ],
  }),
  a("chez-nous-la-tabaski-rime-avec-partage-et-generosite", "Chez nous, la Tabaski rime avec partage", "2025-06-05", "Chroniques", {
    summary: "Une journée conviviale offerte aux collaborateurs pour célébrer la Tabaski.",
    body: [
      P("La Tabaski est bien plus qu'une fête : un moment de solidarité, de communion et de reconnaissance."),
      P("Pour la célébrer, la SODECA a offert à ses collaborateurs une journée conviviale, faite de rires, d'échanges et de bonne humeur, autour des valeurs de la maison."),
      P("Bonne fête de Tabaski à toutes et à tous."),
    ],
  }),
  a("soiree-de-lancement-casamancaise-le-jus", "Soirée de lancement Casamançaise Le Jus", "2025-05-13", "Chroniques", {
    summary: "Lancement officiel de Casamançaise Le Jus et présentation du Maad-Mangue, qui rejoint les six parfums de la gamme.",
    body: [
      P("Le week-end dernier, une soirée haute en couleurs a marqué le lancement officiel de Casamançaise Le Jus."),
      P("Elle a aussi été l'occasion de présenter le Maad-Mangue, qui rejoint les six parfums déjà commercialisés."),
      P("Une gamme pensée pour accompagner tous les moments du quotidien, tout en soutenant les agriculteurs locaux. Merci aux invités, partenaires et collaborateurs qui ont fait le succès de la soirée."),
    ],
  }),
  a("un-defile-une-fierte-une-equipe-unie", "Un défilé, une fierté, une équipe unie !", "2025-04-08", "Chroniques", {
    location: "Cap Skirring",
    summary: "Le 4 avril, la Casamançaise a défilé avec fierté au Cap Skirring pour la fête de l'Indépendance.",
    body: [
      P("Le 4 avril, à l'occasion de la fête de l'Indépendance, la Casamançaise a défilé avec fierté au Cap Skirring."),
      P("Un moment de solidarité et de célébration pour marquer ce jour historique, en équipe."),
    ],
  }),
  a("ndogou-de-la-sodeca", "Ndogou de la SODECA", "2025-03-17", "Chroniques", {
    location: "Rond-point de Hann, Dakar",
    summary: "Le 12 mars, des paniers de ndogou distribués au rond-point de Hann, avec Linguère, Malcom, Mame Balla et Jeeba.",
    video: yt("7CfiR4JZ2OY", "Distribution de ndogou 2025"),
    body: [
      P("Le 12 mars, la Casamançaise a organisé un ndogou au rond-point de Hann, pour partager un moment de convivialité et un geste de solidarité pendant le Ramadan et le Carême."),
      P("En fin d'après-midi, à l'heure de la rupture du jeûne, les équipes et leurs partenaires ont distribué des paniers de ndogou aux passants et aux personnes présentes."),
      P("Les partenaires Linguère, Malcom, Mame Balla et Jeeba ont enrichi l'événement de leur présence et renforcé l'esprit de solidarité de cette initiative."),
    ],
  }),
  a("senegal-world-tennis-tour-2025", "Sénégal World Tennis Tour 2025", "2025-03-08", "Chroniques", {
    location: "Olympic Club, Dakar",
    summary: "Du 10 au 22 février à l'Olympic Club, des joueurs de 13 à 18 ans venus de 25 pays.",
    facts: [
      { label: "Pays représentés", value: "25" },
      { label: "Âge des joueurs", value: "13 à 18 ans" },
    ],
    body: [
      P("Du 10 au 22 février, l'Olympic Club a accueilli le Sénégal World Tennis Tour 2025. De jeunes talents de 13 à 18 ans, venus de 25 nations, se sont affrontés en simple et en double, chez les garçons comme chez les filles."),
      P("Sponsor de l'événement, la Casamançaise a eu l'honneur d'offrir des goodies à la fille de Mike Tyson, présente lors du tournoi, ainsi qu'aux gagnants."),
      P("Une participation qui renforce la visibilité de la marque et son soutien aux jeunes talents et aux événements sportifs internationaux."),
    ],
  }),
  a("forum-economie-blue", "Forum Économie bleue", "2024-11-22", "Chroniques", {
    location: "Saint-Louis",
    summary: "Présence au forum international de l'économie bleue à Saint-Louis, les 14 et 15 novembre.",
    body: [
      P("Les 14 et 15 novembre, la Casamançaise a participé à Saint-Louis au forum international sur l'économie bleue, consacré aux enjeux de l'eau."),
      P("Experts et acteurs venus du monde entier y ont partagé idées et solutions en matière de gestion de l'eau, entre défis mondiaux et initiatives locales."),
      P("Pour l'entreprise, l'occasion de renforcer son engagement pour une gestion durable des ressources hydriques."),
    ],
  }),
  a("qhse", "QHSE", "2024-10-22", "Chroniques", {
    summary: "Lancement d'un cycle de formations internes : production, maintenance, logistique et QHSE.",
    body: [
      P("Le personnel de la SODECA entame une série de formations internes dans des domaines essentiels : production, maintenance, logistique et QHSE."),
      P("Première session à l'honneur : les agents de surface, formés sur cinq thématiques."),
      L("Les bonnes pratiques d'hygiène (BPH).", "Les techniques de nettoyage industriel.", "L'utilisation de produits homologués.", "La réduction des contaminations croisées.", "La gestion des déchets."),
      P("Objectif : renforcer les compétences des équipes et garantir un environnement de travail sûr et efficace."),
    ],
  }),
  a("vers-un-avenir-eco-responsable", "Vers un avenir éco-responsable !", "2024-10-22", "Chroniques", {
    summary: "Un projet pour réduire les émissions de méthane issues des déchets organiques, avec GGGI, Generizon et le Global Methane Hub.",
    body: [
      P("La SODECA s'engage dans un projet innovant pour réduire les émissions de méthane issues de ses déchets organiques — une étape vers un modèle de croissance verte et durable."),
      P("Ce projet est mené avec l'Institut mondial de la croissance verte (GGGI), Generizon et le Global Methane Hub (GMH), que l'entreprise remercie pour leur confiance et leur collaboration."),
      P("Une œuvre commune, au service d'un Sénégal éco-responsable."),
    ],
  }),
  a("magal-2024", "Magal 2024", "2024-08-23", "Chroniques", {
    location: "Touba",
    summary: "Approvisionnement en eau pendant le Magal, via les distributeurs et le dépôt de la route de Ndamatou.",
    body: [
      P("Pour le Magal 2024, l'équipe de la Casamançaise s'est organisée pour fournir de l'eau en quantité suffisante."),
      P("Les fidèles pouvaient s'approvisionner auprès des distributeurs ou au dépôt situé sur la route de Ndamatou, en face de l'ancienne préfecture."),
    ],
  }),
  a("ziguinchor-celebre-la-fete-de-la-musique", "Ziguinchor célèbre la fête de la musique !", "2024-06-25", "Chroniques", {
    location: "Centre culturel de Ziguinchor",
    summary: "Le 21 juin, des concerts au centre culturel de Ziguinchor, avec le soutien de la Casamançaise.",
    body: [
      P("Le 21 juin, la fête de la musique a aussi résonné à Ziguinchor : des concerts ont été organisés au centre culturel, avec le soutien de la Casamançaise."),
      P("Des moments de culture et de joie partagés avec le public de la ville."),
    ],
  }),
  a("la-casamancaise-sponsor-des-10km-de-dakar", "La Casamançaise sponsor des 10 km de Dakar", "2024-05-10", "Chroniques", {
    location: "Dakar",
    summary: "Aux côtés des coureurs des 10 km de Dakar.",
    body: [
      P("La Casamançaise a sponsorisé les 10 km de Dakar et accompagné chaque participant dans la réalisation de ses objectifs."),
      P("Bravo à tous les coureurs."),
    ],
  }),
  a("partenariat-aibd-x-casamancaise", "Partenariat AIBD x Casamançaise", "2023-10-24", "Chroniques", {
    location: "Aéroport de Cap Skirring",
    summary: "Habillage de l'aéroport de Cap Skirring, avec une journée de lancement le 21 octobre 2023.",
    body: [
      P("La Casamançaise et l'AIBD ont conclu un partenariat pour l'habillage de l'aéroport de Cap Skirring."),
      P("La marque est fière d'accompagner les voyageurs dans leur expérience aéroportuaire. Le lancement s'est tenu le 21 octobre 2023."),
    ],
  }),
  a("partenariat-air-senegal-x-casamancaise", "Partenariat Air Sénégal x Casamançaise", "2023-10-02", "Chroniques", {
    summary: "La Casamançaise désormais servie à bord des vols Air Sénégal.",
    body: [
      P("La Casamançaise et la compagnie nationale Air Sénégal ont noué un partenariat."),
      P("Désormais, les passagers des vols Air Sénégal peuvent savourer la Casamançaise à bord, pour une hydratation de qualité et un voyage rafraîchissant."),
    ],
  }),
  a("mawlid-2023-visite-de-la-sodeca-a-tivaouane", "Mawlid 2023 : visite de la SODECA à Tivaouane", "2023-10-01", "Chroniques", {
    location: "Tivaouane",
    summary: "Une délégation conduite par la Directrice commerciale a été reçue à Tivaouane et a vérifié la distribution de l'eau.",
    body: [
      P("Dans le cadre des préparatifs du Mawlid 2023, une délégation de la SODECA, conduite par sa Directrice commerciale, s'est rendue à Tivaouane."),
      P("Elle a rendu visite à Serigne Babacar Sy Abdou, représentant du Khalife des Tidjanes, puis à Serigne Moustapha Sy Al Amine."),
      P("La délégation est également passée chez plusieurs partenaires pour s'assurer de la bonne distribution de l'eau pendant l'événement, et a réaffirmé l'engagement de la SODECA pour une meilleure organisation du Gamou."),
    ],
  }),
].sort((x, y) => (x.date < y.date ? 1 : -1));

export const rseArticles = articles.filter((x) => x.category === "RSE");
export const newsArticles = articles;
export const getArticle = (slug: string) => articles.find((x) => x.slug === slug);
export const rseThemes: RseTheme[] = ["Environnement", "Engagement sociétal", "Engagement humain", "Développement local"];

/** Durée de lecture estimée (230 mots/minute), au moins 1 minute. */
export const readingTime = (article: Article) => {
  const words = article.body
    .map((b) => (b.type === "list" ? b.items.join(" ") : b.type === "image" ? "" : b.text))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 230));
};
