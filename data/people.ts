/** Série « La voix de l'eau » publiée sur casamancaise.com/la-voix-de-leau/ (rôles reformulés). */
const V = "https://www.casamancaise.com/wp-content/uploads/2023/12/";

export type VoiceTeam = "Sur le terrain" | "Logistique et production" | "Qualité et technique" | "Fonctions support";

export interface Voice {
  name: string;
  role: string;
  /** Résumé reformulé de la légende publiée avec la vidéo. */
  line: string;
  team?: VoiceTeam;
  /** Vidéo MP4 hébergée sur casamancaise.com (série de décembre 2023). */
  video: string;
}

/**
 * « La voix de l'eau » : série de portraits vidéo publiée en décembre 2023 (compte à rebours jusqu'à Noël),
 * un collaborateur par jour. Ordre de la page officielle ; vidéos hébergées sur casamancaise.com.
 */
/** Couverture de chaque vidéo : une image prise au début du film (fichiers dans /assets/images/voix/). */
export const voicePoster = (video: string) => `/assets/images/voix/${video.split("/").pop()!.replace(/\.mp4$/, "")}.webp`;

export const voicesIntro = {
  title: "Les vœux de l'équipe",
  line: "L'équipe de la SODECA présente ses vœux pour la nouvelle année et annonce la suite de l'histoire de la Casamançaise.",
  video: `${V}e5c1c9df-789b-4443-bb1f-2d1284b81906.mp4`,
};

export const voices: Voice[] = [
  { name: "Diatou Diedhiou", role: "À la SODECA depuis 2020", line: "Clôt la série en partageant son parcours et ses passions.", video: `${V}1cea3fc2-71fb-4646-b4e3-5cdcda19ff33.mp4` },
  { name: "Bernard Mané", role: "Magasinier", line: "Dévoile les exigences de son métier, à deux jours de Noël.", team: "Logistique et production", video: `${V}d7ff5917-caf1-4f29-9604-580924d7e883.mp4` },
  { name: "Mamadou Diop", role: "À la SODECA depuis 2016", line: "Raconte son expérience et ses souhaits pour 2024.", video: `${V}2f7ff34e-b267-4465-89e5-f83f88727141.mp4` },
  { name: "Dieynaba Ba", role: "Promotrice", line: "Explique comment elle assure la disponibilité des produits sur le marché.", team: "Sur le terrain", video: `${V}7716bef3-3d80-4c67-a303-91f50c94a9f6.mp4` },
  { name: "Aïnina Aïdara", role: "Responsable de la zone Dakar Centre", line: "Jeune entrepreneur ambitieux, il présente son rôle.", team: "Sur le terrain", video: `${V}8574f25e-dd69-495c-bc12-54c1ae0a7119.mp4` },
  { name: "Yama Diallo", role: "Responsable grande distribution", line: "Parle de son métier… et dévoile un autre talent, la décoration.", team: "Sur le terrain", video: `${V}f181bdb1-344a-4951-b4e3-cbea8fe6f9a9.mp4` },
  { name: "Ibrahima Diop", role: "Superviseur de l'équipe de contrôle", line: "Présente une journée type et son vœu pour 2024.", team: "Qualité et technique", video: `${V}4e9ce10a-1ed2-482e-b796-4083d0add431.mp4` },
  { name: "Moussa Diallo", role: "Assistant informatique depuis 2017", line: "Partage son parcours et ses vœux pour le Sénégal.", team: "Fonctions support", video: `${V}41180743-afcd-4294-a394-aab870cca3dd.mp4` },
  { name: "Backa Diack", role: "Chargée de trade marketing", line: "Entre théorie et terrain, elle révèle ses trois talents.", team: "Sur le terrain", video: `${V}2455716b-49f5-40a8-ac54-ee88fdec49f9.mp4` },
  { name: "Lilian Ouanga", role: "Responsable hôtels, cafés et restaurants", line: "Partage son expérience à la SODECA.", team: "Sur le terrain", video: `${V}9d81247c-5b73-4f18-b812-1328fe42398d.mp4` },
  { name: "Patrick Nola", role: "Responsable importations et exportations", line: "Raconte son expérience à la SODECA.", team: "Logistique et production", video: `${V}aa75d608-385c-44bc-b014-e1889d7d73d6-1.mp4` },
  { name: "Djiby Gueye", role: "Gardien de la qualité", line: "Distingué pour sa rigueur — et réputé ambianceur — il présente son parcours.", team: "Qualité et technique", video: `${V}748ef15c-3142-45ba-856d-234012a9fcbd.mp4` },
  { name: "Djibril N'Diaye", role: "Chef de quai", line: "Raconte son quotidien et adresse ses vœux au Sénégal.", team: "Logistique et production", video: `${V}7f994ce2-4773-4c54-b22a-66524c6f9270.mp4` },
  { name: "Birama Traoré", role: "Promoteur", line: "Fait entrer les produits dans les boutiques de quartier, et glisse un souhait taquin.", team: "Sur le terrain", video: `${V}1bda7f52-962d-4eb9-bc8f-a7457113d32a.mp4` },
  { name: "Juliana Lambal", role: "Présente depuis les débuts de la SODECA", line: "Raconte le moment qui a le plus marqué sa carrière.", video: `${V}7c9e5d5f-674f-45ca-92c5-0d3df5b6c937.mp4` },
  { name: "Birahim Fall Seye", role: "Assistant technique", line: "La preuve qu'on peut exceller sans des années d'expérience préalable.", team: "Qualité et technique", video: `${V}fb902da7-2a2c-4389-a32d-7a0ad76c84bc.mp4` },
  { name: "Mamadou Mbodji", role: "Trésorier", line: "Pilier de l'équipe de football de la SODECA, il présente ses activités.", team: "Fonctions support", video: `${V}LA-VOIX-DE-LEAU-VIDEO-6.mp4` },
  { name: "Yves Dionou", role: "Infirmier", line: "Veille sur le bien-être des équipes et présente ses vœux de fêtes.", team: "Fonctions support", video: `${V}LA-VOIX-DE-LEAU-VIDEO-3.mp4` },
  { name: "Alioune Badara Diallo", role: "Département QHSE", line: "Parle de son engagement pour la pureté de l'eau.", team: "Qualité et technique", video: `${V}LA-VOIX-DE-LEAU-VIDEO-5-1.mp4` },
  { name: "Famara Sagna", role: "Magasinier", line: "De manutentionnaire à magasinier : ses moments préférés et un talent caché.", team: "Logistique et production", video: `${V}LA-VOIX-DE-LEAU-VIDEO-8-1-1.mp4` },
  { name: "Constance Manga", role: "Collaboratrice de la SODECA", line: "Au sourire contagieux, elle raconte son histoire et un vœu spécial pour 2024.", video: `${V}LA-VOIX-DE-LEAU-VIDEO-1-2.mp4` },
  { name: "Amadou Paul Samaté", role: "Acheteur senior", line: "Décrit son quotidien et son rôle dans la production de l'eau.", team: "Logistique et production", video: `${V}LA-VOIX-DE-LEAU-VIDEO-7-1.mp4` },
  { name: "Falon Gloria", role: "Équipe logistique", line: "Raconte son évolution à la SODECA et l'amour de son travail.", team: "Logistique et production", video: `${V}LA-VOIX-DE-LEAU-VIDEO-4-1.mp4` },
  { name: "Thierry Sossou", role: "Unité de production", line: "Présente son rôle dans la fabrication de l'eau et ses vœux.", team: "Logistique et production", video: `${V}LA-VOIX-DE-LEAU-VIDEO-2.mp4` },
];

/** Les 14 témoignages publiés sur /vos-temoignages/ (extraits courts, orthographe d'origine). */
export const allTestimonials = [
  { author: "Jeanne Marie Mendy", platform: "Facebook", quote: "Mon petit-fils chéri l'appelle mignonnette donc 330ml rek, Casamance dieum kanam" },
  { author: "Sokhna Niasse Diakité", platform: "Facebook", quote: "Mon format préféré en bouteille incassable merci Casamançaise" },
  { author: "papa_cherif_niang", platform: "Facebook", quote: "Meilleure eau du Sénégal" },
  { author: "nofly858", platform: "Facebook", quote: "Code phare @casamancaise ndoxx" },
  { author: "aissata_diarra03", platform: "Facebook", quote: "Maad-mzngue meilleur saveur rien à dire" },
  { author: "dieryngone_", platform: "Facebook", quote: "Meilleur jus" },
  { author: "sadioanais", platform: "Facebook", quote: "Ditax moy notre matcha nationale" },
  { author: "jeannemariemendy", platform: "Instagram", quote: "Surtout jus d'orange bi Casamançaise di défar, bobou amoul ngar" },
  { author: "Aicha_bamba", platform: "Facebook", quote: "Ayeee xalei you meun guene rk dama diakhlé dale casamançaise meilleur walahi" },
  { author: "Mohamed Boye", platform: "Facebook", quote: "j'ai commencé depuis deux semaines à boire la casamancaise et franchement j'adore" },
  { author: "Papa Ismaila DIENG", platform: "Twitter", quote: "Ngeen topp ma 'takkal, takkal...'. J'ai trouvé ma femme. J'ai soif et…" },
  { author: "Mame Diarra' Abdiim", platform: "Twitter", quote: "Vraiment à 11:33 je vous dis que l'eau correcte n'est pas de…" },
  { author: "Bokko App", platform: "Twitter", quote: "10h 5e et dernier jour. Nous prenons des gens sur la route…" },
  { author: "Ibuka Ndjoli", platform: "Twitter", quote: "Je viens d'acheter une bouteille d'eau @casamancaise de 10L, juste à cause…" },
] as const;

export const qhseCommitments = [
  "Maintenir et renforcer la satisfaction et la confiance de nos clients.",
  "Respecter les exigences légales et réglementaires applicables.",
  "Améliorer la sécurité sanitaire de nos produits.",
  "Maintenir et consolider notre position de leader sur le marché sénégalais.",
  "Mettre en place une organisation efficace.",
  "Impliquer le personnel dans la protection de l'environnement.",
  "Améliorer la santé et la sécurité au travail.",
] as const;
