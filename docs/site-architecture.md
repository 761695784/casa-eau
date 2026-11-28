# Architecture du site

> Cartographie complète des pages, établie après l'audit (`docs/source-audit.md`).
> Statut au 27/11/2026 : toutes les routes sont livrées (phases 3 à 5).

## 1. Arborescence

| Route | Contenu | Niveau d'immersion | Phase | Statut |
|---|---|---|---|---|
| `/` | Accueil, scènes A01 → A11 | Maximal | 3 | ✅ Livrée |
| `/nos-produits` | Vue d'ensemble des trois univers | Premium | 4 | ✅ Livrée |
| `/eau-minerale` | Scènes E01 → E07 | Maximal | 4 | ✅ Livrée |
| `/eau-minerale/[slug]` | 300 ml, 600 ml, 1 L, 1,5 L, 10 L | Fiche | 4 | ✅ Livrée |
| `/eau-gazeuse` | Scènes G01 → G05 | Maximal | 4 | ✅ Livrée |
| `/le-jus` | Scènes J01 → J09 | Maximal | 4 | ✅ Livrée |
| `/le-jus/[slug]` | 8 saveurs | Fiche | 4 | ✅ Livrée |
| `/groupe` | Le groupe SODECA | Premium | 5 | ✅ Livrée |
| `/groupe/notre-histoire` | Campagne « de la Terre à l'Eau », films | Premium | 5 | ✅ Livrée |
| `/groupe/notre-savoir-faire` | Processus (selon infos validées) | Premium | 5 | ✅ Livrée |
| `/groupe/la-voix-de-leau` | 23 portraits de collaborateurs | Premium | 5 | ✅ Livrée |
| `/groupe/politique-qhse` | 7 engagements QHSE | Sobre | 5 | ✅ Livrée |
| `/nos-engagements` et `/[slug]` | Actions RSE filtrables | Premium | 5 | ✅ Livrée |
| `/actualites` et `/[slug]` | Magazine des chroniques | Premium | 5 | ✅ Livrée |
| `/temoignages` | 14 témoignages authentiques | Sobre | 5 | ✅ Livrée |
| `/mediatheque` | Films, photos, interviews | Premium | 5 | ✅ Livrée |
| `/carrieres`, `/carrieres/offres`, `/carrieres/candidature-spontanee` | Recrutement | Sobre | 5 | ✅ Livrée |
| `/professionnels`, `/professionnels/devenir-distributeur` | Espace B2B (proposition) | Sobre | 5 | ✅ Livrée |
| `/contact` | Coordonnées officielles + formulaire démo | Sobre | 5 | ✅ Livrée |
| `/mentions-legales`, `/politique-de-confidentialite` | Légal | Sobre | 5 | ✅ Livrée |
| `/not-found` | 404 de marque | Sobre | 3 | ✅ Livrée |

300 ml et 600 ml, comme le site officiel et les étiquettes des photos produit (voir C1/C2).

Ajouts issus de l'audit : `/groupe/la-voix-de-leau` (page existante non référencée dans le menu actuel) et la séparation Actualités (chroniques) / Nos engagements (RSE), qui reprend les deux catégories WordPress.

## 2. Navigation
- **Barre** : logo · Nos produits (méga-menu) · Le Groupe · Nos engagements · Actualités · Contact · bouton « Espace professionnel ».
- **Méga-menu Nos produits** : trois colonnes éditoriales (Eau minérale, Eau gazeuse, Le Jus) avec une vraie miniature produit chacune, les formats ou saveurs en liens directs.
- **Mobile** : menu plein écran, liens en grand corps, sous-liens dépliables, coordonnées en pied.
- **Variantes** : `transparent-clair` (sur scène sombre), `transparent-sombre` (sur scène claire), `opaque` (après 80 px de scroll). Chaque scène déclare sa variante via `data-nav-theme`.

## 3. Footer
Bord supérieur en silhouette de palmiers (ressource de la charte) ; logos Casamançaise et « Mise en bouteille par la SODECA » ; colonnes Univers · Groupe · Utile ; coordonnées officielles ; réseaux ; mention de démonstration non officielle.

## 4. Données
Centralisées et typées dans `data/` (aucun CMS à ce stade) :
- `data/products.ts` — eaux, gazeuse, 8 saveurs (ingrédients, nutrition publiée, palette, statut de vérification).
- `data/company.ts` — faits SODECA vérifiés, contacts, réseaux, jalons.
- `data/news.ts` — 56 articles publiés (chroniques et RSE) : titre et date d'origine, résumé reformulé, thème RSE, photo, URL source.
- `data/community.ts` — sélection de l'accueil (actions RSE, dernières actualités, 4 témoignages), partenaires, `formatDate`.
- `data/people.ts` — série « La voix de l'eau » (23), 14 témoignages, 7 engagements QHSE.
- `data/navigation.ts` — univers produits, menu, pied de page.
- `data/bottle-profiles.json` — silhouettes mesurées des bouteilles pour la 3D.

Chaque donnée porte sa source (`sourceUrl`). Le passage à un CMS (Sanity, Strapi, WordPress headless) consistera à remplacer ces modules par des fonctions `get*()` de même signature.

## 5. SEO de la démonstration
- `robots: noindex, nofollow` global + `app/robots.ts` qui interdit tout.
- Protection d'accès par mot de passe (Basic Auth) dans `proxy.ts`, activée dès que `DEMO_USER` / `DEMO_PASSWORD` sont définis.
- Métadonnées uniques par page et Open Graph déjà préparés pour la production.

## 6. Composants par univers
- `components/home/` — scènes A01 → A11 de l'accueil.
- `components/products/` — `EauHero`, `FiltrationScene`, `GazeuseHero`, `BottleShowcase` (bouteille 3D pilotée au scroll), `JusHero`, `BrickShowcase` (brique 3D), `FlavourExplorer`, `PourSequence` (séquence J07), `OtherUniverses`.
- `components/three/` — `Product3D` (un produit, chargement, replis), `ProductStage` (scène R3F), `ProductModels` (géométries issues des détourages), `BrickCarousel3D` / `BrickCarouselStage` (plusieurs briques : carrousel piloté au scroll ou éventail).
- `components/news/` — `NewsBrowser` (recherche, filtres, année, pagination, article à la une), `ArticleView`.
- `components/groupe/Timeline`, `components/media/Gallery`, `components/forms/DemoForm`, `components/ui/` (PageHeader, Breadcrumbs, Reveal, SectionTitle, DemoBadge, LegalPage).
