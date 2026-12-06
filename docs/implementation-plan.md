# Plan d'implémentation

## 1. Environnement constaté (phase 1)
- Next.js **16.4.6** (App Router, `cacheComponents: true`, `partialPrefetching: true`), React 19.3, TypeScript 5, Tailwind CSS 4.3 via `@tailwindcss/turbopack`.
- GSAP 3.15, @gsap/react 2.1, Lenis 1.3, Three 0.187, @react-three/fiber 9.8, @react-three/drei 10.7.
- `lucide-react` et `motion` ont été ajoutés par Majeli Connect en cours de projet : lucide pour les icônes d'interface, `motion/react` pour les transitions d'interface (onglets, filtres, formulaires, apparitions éditoriales). GSAP reste la seule source des scènes pilotées par le scroll.
- `AGENTS.md` lu : les guides de `node_modules/next/dist/docs/` ont été consultés (polices, métadonnées, images, `proxy.ts`, Cache Components).
- La police est servie en local (`next/font/local`, fichier OFL copié dans `app/fonts/`) : aucune requête vers Google Fonts, build possible hors ligne.

## 2. Répartition des Skills

| Skill | Disponible | Responsabilité attribuée |
|---|---|---|
| Frontend Design | ✅ | Direction artistique, tokens, typographie, critique des compositions |
| GSAP ScrollTrigger | ✅ | Timelines, pin, scrub, image sequence, nettoyage `useGSAP` |
| Skills Main (Emil Kowalski) — *animation-performance*, *mobile-native* | ✅ | Propriétés animées, budget de frame, socle mobile (svh, safe areas, hover gated, tap highlight) |
| 3D Web Pack — *scroll-3d-scene* | ✅ | Câblage Lenis ↔ ScrollTrigger (source unique de scroll) |
| Three.js Skills (geometry, materials, r3f, performance, accessibility) | ✅ | Produits 3D issus des détourages (`components/three/`) : géométrie de révolution, matériaux sRGB sans tone mapping, rendu coupé hors écran, repli photo (sans WebGL, rendu logiciel, mouvement réduit) |
| Directeur artistique pub IA | ✅ | Non utilisé : il produit des visuels générés par IA, interdits pour les produits et les scènes documentaires |
| Majeli Motion Studio | ✅ | Non utilisé en phase 3 (production vidéo) ; pertinent pour un teaser de présentation commerciale |
| Founder Marketing | ✅ | Non utilisé en phase 3 ; pertinent pour l'argumentaire de la proposition commerciale |
| Sous-skills « image sequence », « design systems » dédiés | ❌ | Non présents en tant que skills séparés : couverts par GSAP ScrollTrigger et Frontend Design |

## 3. Méthode par ressource animée
Voir `docs/assets-inventory.md` § « Méthode d'intégration par animation ».

## 4. Phases

| Phase | Contenu | Statut |
|---|---|---|
| 1 | Audit projet, skills, ressources, vidéos, site officiel ; docs | ✅ |
| 2 | Tokens, police, navigation + méga-menu, menu mobile, footer, Lenis/GSAP, données typées, assets | ✅ |
| 3 | Accueil A01 → A11, tests navigateur desktop + mobile | ✅ — **point de validation** |
| 4 | Eau minérale, Eau gazeuse, Le Jus, fiches produits, `pack-et-verre` en séquence | ✅ |
| 5 | Pages institutionnelles, RSE, actualités, carrières, pro, contact | ✅ |
| 6 | Optimisation médias, perfs mesurées (Lighthouse), SEO, a11y | ✅ |
| 7 | Contrôle qualité complet | ✅ (voir § 9) |

## 5. Architecture du code

```
app/
  layout.tsx            police locale, métadonnées noindex, providers
  page.tsx              accueil (composant serveur) — assemble les scènes
  not-found.tsx         404 de marque
  robots.ts             Disallow: /
  (pages)/...           routes d'attente des phases 4–5
components/
  layout/               SmoothScroll (Lenis+GSAP), DemoNotice, SiteFooter
  navigation/           SiteHeader, MegaMenu, MobileMenu
  home/                 une scène par fichier (SceneAwakening, SceneWaterReveal, …)
  immersive/            ImageSequence, BubbleCanvas, DropletCanvas, GoldStroke, AutoVideo
  ui/                   ButtonLink, Placeholder
data/                   contenus typés + sources
hooks/                  useReducedMotion, useInView
lib/animations/         gsap.ts (enregistrement unique des plugins), tokens d'easing
lib/seo/                métadonnées partagées
types/                  types de contenu
scripts/                optimize-assets.py
docs/                   documentation projet
proxy.ts                protection Basic Auth de la démo
```

Règles : composants serveur par défaut ; `"use client"` uniquement pour les scènes animées ; chaque scène gère ses ScrollTriggers via `useGSAP({ scope })`, ce qui garantit le nettoyage au changement de route.

## 6. Chargement des médias
- Images : `next/image` (AVIF/WebP, `sizes` adaptés) à partir des WebP optimisés.
- Séquence 1 L : la première image est chargée immédiatement, le reste seulement quand la scène approche (`IntersectionObserver`, marge 150 %), variante mobile selon la largeur.
- Vidéos : `preload="none"` + poster ; lecture déclenchée à l'écran, pause hors écran ; jamais en mouvement réduit.
- Films complets (gazeuse, Le Jus) : chargés uniquement au clic.

## 7. Prochaines décisions à prendre avec la SODECA
Voir `docs/source-audit.md` § 5.

## 8. Résultats de contrôle (fin de phase 3, mesurés le 27/11/2026)

Mesures réalisées dans l'environnement de travail (Chrome headless, serveur `next start` local) : elles sont indicatives et devront être refaites sur l'hébergement de préproduction et sur un vrai smartphone.

| Vérification | Résultat |
|---|---|
| `npx eslint .` | 0 erreur, 0 avertissement |
| `npx tsc --noEmit` | 0 erreur |
| `npm run build` | OK — 53 pages générées (statiques ou pré-rendu partiel) |
| Routes du menu, du méga-menu et du footer | toutes en 200 ; adresse inconnue → 404 de marque |
| Débordement horizontal (1440 px et 390 px) | aucun |
| Erreurs console sur l'accueil | aucune |
| Interactions testées | méga-menu (clic, Échap), menu mobile, sélecteur de formats (lecture vidéo), dialogue « Voir le film » |
| Mouvement réduit | contenus visibles, séquence figée, saveurs en carrousel, travelling remplacé par un défilement vertical |
| Lighthouse desktop | Performance 98 · Accessibilité 97 → corrigée (contraste de la jauge) · Bonnes pratiques 96 · SEO 66 (attendu : `noindex` volontaire) |
| Lighthouse mobile (simulation 4G lente) | Performance 70 · LCP 5,2 s · TBT 420 ms · CLS 0 · 1,5 Mo au chargement |

### Pistes d'optimisation identifiées (phase 6)
- LCP mobile : la signature « Naturelle comme j'aime » est révélée par un masque animé ; afficher une première moitié dès le rendu serveur ou alléger l'animation sur mobile.
- Découper le JavaScript des scènes basses (A06 → A11) en imports dynamiques.
- Encoder les films en AV1/WebM en complément du MP4.

## 9. Contrôle qualité final (phases 6 et 7, mesuré le 27/11/2026)

Mêmes conditions que § 8 (Chrome headless, `next start` local, aucun GPU : la 3D y bascule sur la photo de repli, ce qui correspond au comportement prévu sur les appareils sans accélération).

| Vérification | Résultat |
|---|---|
| `npx eslint .` | 0 erreur, 0 avertissement |
| `npx tsc --noEmit` | 0 erreur |
| `npm run build` | OK — 123 pages générées (statiques ou pré-rendu partiel) |
| 31 routes testées (menu, méga-menu, footer, fiches, articles) | toutes en 200 ; adresse inconnue → 404 de marque. Slug inconnu sous une route dynamique : page 404 de marque servie en streaming (statut 200, limite de `cacheComponents`) |
| Formulaires (contact, candidature, distributeur) | champs requis signalés, focus sur le premier champ en erreur, e-mail invalide refusé, état d'envoi puis confirmation « démonstration » ; **aucune requête réseau autre que GET** |
| Débordement horizontal (1440 px et 390 px) | aucun sur les pages contrôlées |
| Erreurs console | aucune (hors avertissements du pilote WebGL logiciel du navigateur de test) |
| Mouvement réduit | scènes épinglées désactivées, séquences figées sur leur dernière image, 3D remplacée par la photo, contenus lisibles |
| Lighthouse desktop, accueil | Performance 95 · Accessibilité 100 · Bonnes pratiques 96 · SEO 66 (`noindex` volontaire) · LCP 1,4 s |
| Lighthouse mobile (4G lente simulée), accueil | Performance 64 à 75 selon les passages · Accessibilité 100 · LCP 5,2 à 7,4 s · TBT 260 à 450 ms · CLS 0 · 1,37 Mo |
| Lighthouse mobile, autres pages | Le Jus 83–96 · Eau gazeuse 97 · Actualités 79–85 · Contact 100 · Accessibilité 96–97 |

Corrections faites pendant le contrôle : contrastes (fil d'Ariane, légendes, titres du pied de page), repli 3D en rendu logiciel (le TBT mobile de l'accueil passait de 147 s à 0,3–0,5 s), ombre de contact calculée une seule fois, canopée du pied de page qui recouvrait la fin des pages, mention de démonstration raccourcie sur mobile, écran noir à l'entrée de la scène A02.

### Restent à traiter avant une mise en ligne
- LCP mobile de l'accueil : l'élément LCP est la palme décorative animée par GSAP ; il ne s'affiche qu'après l'hydratation. Piste : rendre la première image de la scène sans dépendre du JavaScript sur mobile.
- Films en AV1/WebM en complément du MP4.
- Contenus à obtenir de la SODECA : composition minérale (E04), offres d'emploi, fiche Mangue, droits de l'image de l'ambassadeur, vidéos de « La voix de l'eau ».
- Mesures sur l'hébergement de préproduction et sur de vrais smartphones (iOS et Android).

## 10. Retours de Majeli Connect et phase 8 (27/11/2026)

Retours appliqués :
- **Hero de l'accueil** recentré : signature, bouteille 3D, texte et boutons au centre, halo clair derrière le texte pour la lisibilité. La barre des univers a été retirée (le menu les propose déjà).
- **A05 Explosion de saveurs** refaite : carrousel 3D des six vraies briques piloté au scroll, vague de couleur circulaire à chaque saveur (couleurs relevées dans l'animation officielle), nom géant derrière la brique, fruits de la charte projetés à chaque changement, barre de progression et navigation directe. Repli 2D avec les mêmes photos détourées ; grille statique en mouvement réduit.
- **Bandeau « Dooleel sunu baykat yi »** : l'affiche de campagne (très vide) est remplacée par un bandeau plein écran sur la photo des cultivateurs, avec la signature en typographie défilante et le macaron « Tey mu neex ».
- **Hero /le-jus** : éventail 3D des six briques qui s'ouvre à l'arrivée et s'écarte au scroll, « Tey mu neex » en fond, fruits flottants ; repli sur la photo officielle de la gamme.
- **Nouvelles photos** intégrées sur /eau-minerale et dans la médiathèque.

Phase 8 (préparation de la mise en ligne) :
- LCP mobile de l'accueil : l'élément mesuré est la palme décorative. Son animation d'entrée ne la déplace plus (échelle décroissante), mais la mesure simulée reste entre 4,5 et 6,9 s selon les passages dans cet environnement. À remesurer sur l'hébergement de préproduction ; piste suivante : servir une palme plus légère sur mobile ou la rendre sans JavaScript.
- Films en AV1 testés (SVT-AV1) : −30 % en moyenne mais perte de netteté visible à 480 px et fichiers plus lourds pour 330 ml / 500 ml. **Non retenu** : on garde le H.264 actuel.
- Contraste : les étapes du « voyage d'une goutte » ne sont plus atténuées (seul le repère latéral s'allume).

Mesures après ces changements (même environnement) : Lighthouse mobile accueil 56–73 (accessibilité 100), /le-jus 82 (accessibilité 100), /eau-minerale 97.

## 11. Deuxième série de retours (27/11/2026)
- Petits formats passés à **300 ml « L'astucieuse »** et **600 ml « La populaire »** (routes `/eau-minerale/300-ml` et `/600-ml`), illustrés par les photos de la marque avec un lent zoom ; les films 330/500 ne sont plus utilisés.
- **Le groupe** : en-tête avec « SODECA » en lettres géantes découpées dans un paysage de Casamance, deux vraies photos de l'entreprise en cartes flottantes, chiffres publiés qui se comptent.
- **Nos engagements** : en-tête avec mur vivant des photos d'actions RSE en trois colonnes défilantes (sens alternés, pause au survol, arrêt en mouvement réduit), thèmes avec compteurs.
- **Actualités** : une de magazine (article à la une, quatre appels, fil des derniers titres qui défile), puis la liste filtrable.
- **Contact** : en-tête plein écran « Parlons-en. », trois cartes Appeler / Écrire / Nous rendre visite, formulaire qui s'adapte au profil (particulier, professionnel, presse, emploi) et affiche l'adresse officielle destinataire.

## 12. Troisième série de retours (27/11/2026)
- **Pied de page** : la canopée de palmiers est désormais dans le flux (`components/layout/FooterCanopy.tsx`) et prend la couleur de la fin de chaque page ; elle ne recouvre plus la pagination des actualités ni « Suivre la Casamançaise ».
- **Composition minérale (E04)** remplie d'après l'étiquette : huit éléments avec jauges proportionnelles et résidu sec mis en avant ; résumé sur chaque fiche format.

## 13. Nouveau hero de l'accueil (28/11/2026)
- **A01 « Au cœur de la source »** (`components/home/SceneAwakening.tsx` + `components/three/CausticBackdrop.tsx`) : fond vert forêt profond, on est sous l'eau de la source. Un shader plein écran dessine les caustiques (la lumière filtrée par la surface), des rais de soleil obliques, des bulles qui montent et s'écartent au passage du curseur, et un halo qui suit la souris.
- Le mot **« Naturelle »** en lettres géantes (ecume), « comme j'aime. » en menthe, et devant, la vraie bouteille 1,5 L en 3D (`Product3D`) qui suit le regard.
- **Ouverture** : la lumière se lève, les lettres sortent de l'eau une à une, la bouteille monte. **Scroll** : les lettres s'écartent, la bouteille avance et pivote, la lumière s'intensifie, puis voile vers A02.
- **Aucun écran de chargement ni contenu bloquant** : tout le texte est rendu côté serveur et reste visible sans JavaScript. Sans WebGL ou en mouvement réduit : fond en dégradés et photo de la bouteille.
- Une première version (« Au ras du bolong », avec écran de chargement) a été abandonnée : `HeroWaterStage.tsx` et `HeroPreloader.tsx` ne sont plus utilisés et peuvent être supprimés.
- **A06 « Au cœur de la Casamance »** (`components/home/SceneCasamance.tsx`) : le travelling horizontal épinglé est remplacé par un anneau 3D (CSS) de six photos de la campagne. Toutes les 3,4 s, l'anneau tourne, la photo suivante vient face au visiteur et sa légende se lève ; la photo active, très floue, colore la section. Glisser, flèches, points (barre de progression), clavier et bouton pause ; lecture suspendue au survol, hors écran et en mouvement réduit.

## 14. Espace d'administration de démonstration (28/11/2026)
- Écrans : connexion par rôle, tableau de bord, actualités (liste + éditeur en blocs), médiathèque, messages, produits, paramètres.
- Effets visibles sur le site public pour le navigateur de démonstration : articles publiés / modifiés / supprimés, bandeau d'information, messages issus des formulaires.
- « Accueil » ajouté dans la navigation.

## 15. Ajouts du 6 décembre 2026

- **Notre histoire** : section « Notre histoire, de la Terre à l'Eau » juste après l'en-tête (`components/groupe/HistoireFilm.tsx`) avec le film de présentation. Le fichier fourni (93,5 Mo) étant identique à l'épisode d'ouverture de « La voix de l'eau », la section lit la vidéo hébergée sur casamancaise.com (`voicesIntro.video`), chargée au clic ; aucune vidéo dans le dépôt. Affiche tirée du film (0:56). Le même film est l'épisode d'ouverture de « La voix de l'eau ».
- **La voix de l'eau** : chaque vidéo a sa couverture, une image prise au début du film (0,7 s ; 4 à 12 s quand le début ne montrait pas le visage). 25 fichiers `public/assets/images/voix/<nom-du-mp4>.webp`, helper `voicePoster()` dans `data/people.ts`. Utilisées sur les cartes, la liste « À suivre », le lecteur et l'attribut `poster` de la vidéo.
- **Ndoxu Reewmi** (`components/products/NdoxuReewmi.tsx`, page Eau minérale, avant les formats) : visuel `dundu-rewmi.png` recomposé en scène. Car rapide détouré (rembg), éclaboussure jaune extraite par couleur, carte du Sénégal redessinée en SVG (Natural Earth, domaine public, `data/senegal-map.ts`), titre en texte réel. La carte se trace, des routes partent de la source, le car entre en scène puis vibre au ralenti. Traduction « L'eau du pays » à faire valider.
- **Nos produits** : nouvel en-tête `components/products/ProductsHero.tsx` — toute la gamme sur une même scène, à l'échelle : 7 briques Le Jus 1 L, 7 mini-briques, eau 300 ml/600 ml, 1 L, 1,5 L, 10 L, La Gazeuse. Détourages ajoutés dans `public/assets/products/stage/` (1 L, petits formats et Bissap-Menthe détourés avec rembg ; mini-briques découpées dans `gamme-jus.webp`). Survol d'une famille, profondeur au pointeur, écartement au défilement ; sur mobile la scène se parcourt du doigt, centrée sur l'eau.
- Contrôles : lint, types, build OK ; captures 1440×900, 1280×720 et 390×844 ; 0 erreur console ; 0 débordement horizontal ; film lu au clic (readyState 4).
