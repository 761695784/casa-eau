# CLAUDE.md — La Casamançaise Immersive

Lire aussi `AGENTS.md` (règles Next.js gérées par `next dev`, à ne pas modifier) et `docs/`.

## Statut
- **Concept indépendant et non officiel** conçu par Majeli Connect pour proposer une refonte à la SODECA.
- Ne jamais laisser entendre que Majeli Connect est mandaté par la SODECA. La mention de démonstration (`components/layout/DemoNotice.tsx`, footer) doit rester visible.
- Démo en `noindex` + `robots.ts` bloquant + Basic Auth (`proxy.ts`, activée par `DEMO_USER` / `DEMO_PASSWORD`). Ne pas publier sans validation.

## Vision artistique
« Naturelle comme j'aime » : un voyage au cœur de la Casamance où les produits sont les personnages principaux.
Fraîcheur, authenticité, fierté locale, confiance. Détails : `docs/creative-direction.md`.
- Une seule famille typographique : Bricolage Grotesque (locale, `app/fonts/`).
- Palette dérivée des emballages : Forêt `#05391D`, Casamançaise `#066730`, Feuille `#62A847`, Ciel d'étiquette `#C9E1F2`, Soleil `#FFC600`, Écume `#F3F8F5` ; couleurs de saveurs dans `data/products.ts`.
- Élément signature : le trait d'or (tracé jaune des campagnes). Une audace à la fois.
- À éviter : cards SaaS répétées, capitales espacées en sur-titre, dégradés décoratifs, glassmorphism, 3D décorative, même apparition sur toutes les sections.

## Règles absolues sur les produits
- Uniquement les vrais produits et emballages (`public/assets/products`, `flavours`, vidéos officielles).
- Interdit : inventer/redessiner une bouteille ou une brique, déformer un logo ou une étiquette, inventer une contenance, une composition, une valeur nutritionnelle, un produit.
- 3D uniquement à partir des vrais détourages (décision Majeli Connect, 27/11/2026) : bouteilles = révolution de la silhouette mesurée sur la photo, avec la photo projetée telle quelle (`components/three/ProductModels.tsx`, profils dans `data/bottle-profiles.json`) ; briques = photo de face officielle posée sur un volume dont les flancs reprennent la couleur relevée sur l'emballage (`brickSide`). Rotation limitée (±0,75 rad bouteilles, ±0,55 rad briques) pour que l'étiquette visible reste celle de la photo. Jamais de modèle inventé, jamais de 360°.
- Repli systématique sur la photo : sans WebGL, en rendu logiciel (SwiftShader/llvmpipe), en mouvement réduit, avant le chargement. `?force3d` force la 3D pour les tests. Détection partagée : `lib/three/webgl.ts` (`useWebGL`).
- Plusieurs briques dans une même scène : `components/three/BrickCarousel3D.tsx` (carrousel A05, éventail J01). Seules les 6 saveurs dont la brique officielle détourée existe y figurent ; Bissap-Menthe et Bouye-Gingembre restent présentées par leur composition officielle.
- Un détourage incomplet (`jus-bouye-gingembre-photo.webp`) n'est jamais présenté comme produit entier.
- Contenances : **300 ml « L'astucieuse » et 600 ml « La populaire »**, comme le site officiel et les étiquettes des photos produit (décision finale Majeli Connect, 27/11/2026). Les films `eau-330ml.mp4` / `eau-500ml.mp4` affichent d'autres contenances : ne jamais les utiliser ; ces formats sont illustrés par `images/photos/format-300ml.webp` et `format-600ml.webp`.
- Fruits, feuilles, gouttes, bulles peuvent être animés s'ils ne trompent pas sur la composition.

## Sources officielles
- https://www.casamancaise.com/ — audit complet dans `docs/source-audit.md` (URL, faits, contradictions, manques).
- Toute donnée vit dans `data/*.ts` avec sa `sourceUrl`. **Ne jamais inventer un fait, un chiffre, une date, un témoignage.** Si l'info manque : ne rien afficher ou afficher « en attente de validation ».
- Emplois : afficher « plus de 400 » (contradiction 400/550). Composition minérale : reprise de l'étiquette (`mineralComposition` dans `data/products.ts`), pH non indiqué donc jamais affiché.
- Ambassadeur (Sadio Mané) : aucune image tant que les droits ne sont pas vérifiés.

## Architecture
- Next.js 16 App Router, `cacheComponents: true`. Composants serveur par défaut ; `"use client"` seulement pour l'interactif.
- `components/{layout,navigation,home,products,groupe,news,media,forms,three,immersive,ui}`, `data/`, `hooks/`, `lib/{animations,seo}`, `types/`, `scripts/`, `docs/`.
- GSAP : importer depuis `lib/animations/gsap.ts` (plugins enregistrés une seule fois). Toujours `useGSAP({ scope })` pour un nettoyage automatique au changement de route.
- Lenis est la seule source de scroll (`components/layout/SmoothScroll.tsx`), synchronisée au ticker GSAP ; désactivée en mouvement réduit.
- `lucide-react` pour les icônes (aucune icône de marque : les réseaux sociaux sont en texte) ; `motion` (`motion/react`) pour les transitions d'interface (onglets, filtres, formulaires, apparitions éditoriales) ; GSAP reste réservé aux scènes pilotées par le scroll. Pas d'autre dépendance sans vraie valeur.
- Routes dynamiques : `generateStaticParams` + `notFound()`. Avec `cacheComponents`, `dynamicParams` n'est pas disponible : un slug inconnu affiche la page 404 de la marque (statut HTTP 200 en streaming).

## Ressources
- Originaux : `CASAMANCAISE/` (ignoré par git, jamais modifié).
- Copies optimisées : `public/assets/` générées par `python3 scripts/optimize-assets.py CASAMANCAISE public/assets` (Pillow, numpy, scipy, FFmpeg). Manifeste : `public/assets/manifest.json`. Inventaire : `docs/assets-inventory.md`.

## Performance
- Animer `transform`, `opacity`, `clip-path` uniquement. Pas de `transition: all`.
- Images via `next/image` avec `sizes`. Vidéos `muted playsInline preload="none"` + poster, lecture à l'écran uniquement.
- Séquences : 1re image immédiate, le reste au chargement différé ; variante mobile ; jamais toutes les séquences du site en même temps.
- Canvas suspendus hors écran. WebGL seulement pour les produits réels (`Product3D`), chargé à la demande, `frameloop` coupé hors écran, ombre de contact calculée une fois. Le fond du hero A01 (`CausticBackdrop`) est un shader procédural (caustiques, rais, bulles) : aucun produit, aucune image inventée. Jamais d'écran de chargement qui bloque la page.
- Ne jamais annoncer un score de performance non mesuré.

## Responsive
- Mobile conçu à part : produit au-dessus du texte, jamais derrière. Pas de débordement horizontal.
- `100svh` pour les scènes, `env(safe-area-inset-*)`, hover limité à `(hover: hover) and (pointer: fine)`, cibles tactiles ≥ 44 px, champs ≥ 16 px.
- Pin/scrub remplacés par des alternatives légères sous 768 px quand nécessaire.

## Accessibilité et SEO
- Un seul `h1` par page, hiérarchie H2/H3, textes alternatifs descriptifs, focus visible, navigation clavier des menus.
- `prefers-reduced-motion` : tout le contenu reste lisible sans animation ni Canvas.
- Métadonnées uniques par page ; données structurées seulement si vérifiées.

## Conventions
- TypeScript strict, composants courts, pas de duplication (pages produits data-driven).
- Textes en français, ton chaleureux et précis ; les expressions wolof de la marque sont conservées telles quelles.
- Formulaires de démonstration : validation côté client, aucune transmission réelle, mention « démonstration ».
- Contenus d'actualité : titre et date tels que publiés, résumé reformulé, lien systématique vers l'article original (aucun texte long reproduit). Données dans `data/news.ts`.
- Vérifier avant de livrer : `npx eslint`, `npx tsc --noEmit`, `npm run build`, inspection visuelle desktop + mobile.
- Si les styles semblent absents en développement : arrêter `npm run dev`, supprimer `.next/`, relancer (cache Turbopack d'une ancienne `globals.css`).

## Actualités (28/11/2026)
- Modèle de contenu prêt pour le back-office : `data/news.ts` (types `Article`, `Block`, `Media`, `Video`), accès via `lib/news/repository.ts` uniquement. Schéma documenté dans `docs/admin-content-model.md`.
- Textes rédigés pour le concept à partir des articles officiels (faits repris, formulation propre, citations courtes uniquement) ; demandé par Majeli Connect. Ne jamais inventer de chiffres, de noms ou de dates absents de l'article source.
- Photos d'articles : `public/assets/images/actualites/<slug>/NN.webp`, fournies par Majeli Connect. Vidéos : identifiants YouTube des articles officiels, chargées au clic (youtube-nocookie).

## Admin de démonstration (28/11/2026)
- `/admin` : simulation sans serveur (localStorage, `lib/admin/store.ts`). Voir `docs/admin-content-model.md`.
- L'habillage public (en-tête, pied de page, Lenis, mention « concept non officiel ») est masqué sous `/admin` par `PublicChrome` ; la mention reste dans le bandeau de l'admin et l'écran de connexion.
- Les formulaires du site n'envoient toujours rien ; ils laissent une copie locale pour la boîte « Messages » (texte des avertissements mis à jour).
- Navigation : lien « Accueil » ajouté (desktop et mobile).
