# Modèle de contenu — Actualités (pour le futur back-office)

Les pages Actualités, Nos engagements et les fiches article lisent leurs données **uniquement** via
`lib/news/repository.ts` (`listArticles`, `getArticleBySlug`, `getAdjacent`, `getRelated`).
Aujourd'hui ces fonctions lisent `data/news.ts` ; demain elles appelleront l'API du back-office.
Tant que l'API renvoie le format ci-dessous, tout article ajouté dans l'admin s'affiche
directement : liste, filtres, pastilles « Vidéo / N photos », page article, galerie, vidéo, partage.

## Article

| Champ | Type | Obligatoire | Rôle |
|---|---|---|---|
| `slug` | texte (minuscules, tirets) | oui | URL : `/actualites/<slug>` ou `/nos-engagements/<slug>` (RSE) |
| `title` | texte | oui | Titre |
| `date` | `AAAA-MM-JJ` | oui | Date de publication (tri, filtre par année) |
| `category` | `"Chroniques"` \| `"RSE"` | oui | Rubrique |
| `theme` | `"Environnement"` \| `"Engagement sociétal"` \| `"Engagement humain"` \| `"Développement local"` | RSE | Filtre de la page Nos engagements |
| `summary` | texte (1–2 phrases) | oui | Chapô : listes, en-tête d'article, partage, SEO |
| `cover` | Media | non | Photo d'en-tête plein cadre et vignette des listes |
| `body` | Block[] | oui | Corps de l'article |
| `gallery` | Media[] | non | Section « En images » (lightbox) |
| `video` | `{ provider: "youtube", id, title }` | non | Section « En vidéo » (chargée au clic) |
| `facts` | `{ label, value }[]` | non | Chiffres clés de l'encadré « En bref » |
| `location` | texte | non | Lieu (en-tête et encadré) |
| `sourceUrl` | URL | non | Lien vers l'article d'origine |

## Media

`{ src, alt, width, height }` — `alt` obligatoire (accessibilité), dimensions en pixels de l'image envoyée.
Conseil d'export : WebP, 1 800 px maximum sur le grand côté, qualité ~78.

## Blocs du corps (`body`)

| `type` | Champs | Rendu |
|---|---|---|
| `paragraph` | `text` | Paragraphe (le premier reçoit une lettrine) |
| `heading` | `text` | Intertitre |
| `quote` | `text`, `cite?` | Citation mise en avant |
| `list` | `items: string[]` | Liste à puces |
| `image` | `image: Media`, `caption?` | Photo dans le texte |

Pour une vidéo YouTube, l'admin n'a besoin que de l'identifiant (ex. `https://youtu.be/0Fs_WVifAcA` → `0Fs_WVifAcA`).

## Espace d'administration de démonstration (`/admin`)

Simulation complète, sans serveur : toutes les données vivent dans le `localStorage` du navigateur
(`lib/admin/store.ts`, clé `casa-admin-demo-v1`). Rien n'est transmis.

| Écran | Fonctions |
|---|---|
| Connexion | Choix du rôle (Administrateur / Rédacteur), sans mot de passe |
| Tableau de bord | Chiffres calculés sur les vrais contenus (articles, vidéos, photos, brouillons, messages), publications des 12 derniers mois, activité récente |
| Actualités | Liste filtrable (statut, rubrique, recherche), modifier, voir, dupliquer, supprimer / restaurer |
| Éditeur | Titre, adresse, chapô, couverture, corps en blocs (paragraphe, intertitre, citation, liste, photo), vidéo YouTube (lien collé), galerie, chiffres clés, date, rubrique, thème, lieu ; aperçu, brouillon, publication, retour à l'origine |
| Médiathèque | Photos du site + imports (glisser-déposer, redimensionnés à 1 400 px), jauge d'espace |
| Messages | Copies locales des formulaires du site (contact, distribution, candidature) : lu / non lu, archiver, supprimer, répondre par e-mail |
| Produits | Catalogue réel en lecture seule, contrôle de complétude des fiches |
| Paramètres | Bandeau d'information affiché sur le site, rôles et droits, export JSON, réinitialisation |

Effets sur le site public (pour ce navigateur uniquement) : les articles publiés apparaissent dans Actualités / Nos engagements
(`NewsBrowser`), les articles modifiés ou supprimés remplacent la version d'origine (`LocalArticleSwitch`), les nouveaux articles
s'ouvrent sur `/actualites/apercu?slug=…`, le bandeau s'affiche en bas de toutes les pages (`AnnouncementBar`).

Pour passer au vrai back-office : remplacer `lib/admin/store.ts` (lecture/écriture) et `lib/news/repository.ts` par des appels à l'API,
ajouter une vraie authentification et un stockage de fichiers. Les écrans ne changent pas.
