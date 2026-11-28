# Direction artistique — La Casamançaise Immersive

> Proposition non officielle de Majeli Connect. Les couleurs ci-dessous sont **dérivées** des logos,
> emballages et campagnes fournis ; elles ne constituent pas une charte officielle.

## 1. Lecture des deux références

Les deux vidéos de `CASAMANCAISE/references-design/` sont des **captures d'écran filmées au téléphone** (576×1024, 30 i/s). Elles ont été inspectées image par image (planches de 48 et 36 images). Ce qu'on en retient, transposé :

### Référence 01 — Kilafanda (43 s)
| Principe observé | Transposition Casamançaise |
|---|---|
| Logotype géant posé sur la photo d'ouverture, repris en reflet au final | Le paysage du bolong en ouverture, la signature « Naturelle comme j'aime » posée sur l'eau ; le final reprend le même cadrage |
| Plans plein écran enchaînés comme des mouvements de caméra (travelling avant dans la maison, vue drone) | Scènes plein cadre : ponton → bouteille surgissant du noir → canopée → vergers |
| Blocs de texte courts, très gras, ancrés en bas à gauche, sur une carte sombre translucide | Titres condensés ancrés en bas à gauche, pas de carte (le voile d'image suffit) |
| Transition « dans les nuages » qui sert de respiration avant un changement de chapitre | Respiration A06 « Au cœur de la Casamance » entre les produits et l'institutionnel |
| Navigation réduite à un logo et un bouton | Barre fine, transparente sur les scènes, opaque au scroll |

### Référence 02 — site produit bissap (23 s)
| Principe observé | Transposition |
|---|---|
| Le produit change de côté à chaque section, légèrement incliné | Les briques Le Jus passent de droite à gauche selon la saveur |
| Pétales flottants autour du produit | Feuilles et fruits issus de la charte (`Sans-titre-2-1.png`) |
| Fond rouge qui vire au violet puis au bleu nuit selon la section | Fond qui prend la couleur exacte de chaque saveur (relevée dans l'animation officielle) |
| « Rien à cacher » : valeurs nutritionnelles reliées au produit par des lignes | Réservé à la page Le Jus (J06) avec les valeurs publiées |
| « Ouvrir. Verser. Savourer. » + canette qui verse | `pack-et-verre.gif` converti en séquence (J07, phase 4) |
| Mot géant en contour en arrière-plan | Contenance géante en arrière-plan des formats (« 1,5 L ») comme dans les films de la marque |

Rien n'est copié : ni marque, ni composition exacte, ni interface.

## 2. Système de tokens

### Couleurs de base
| Nom | Hex | Origine |
|---|---|---|
| Forêt | `#05391D` | Vert du logo assombri pour le texte et les fonds profonds |
| Casamançaise | `#066730` | Vert exact du logotype |
| Feuille | `#62A847` | Silhouette de palmiers de la charte |
| Ciel d'étiquette | `#C9E1F2` | Bleu du cartouche du logo |
| Soleil | `#FFC600` | Trait jaune des campagnes et logo Le Jus |
| Écume | `#F3F8F5` | Blanc froid des étiquettes (volontairement pas crème) |

Couleurs d'univers :
- **Eau minérale** : Forêt → Ciel d'étiquette, accents Soleil.
- **Eau gazeuse** : Menthe `#D3EBDD`, Verre `#2D5646`, Bulle `#9ED1B6` (relevés sur la bouteille).
- **Le Jus** : la couleur de fond de chaque saveur est relevée pixel à pixel dans l'animation officielle.

| Saveur | Fond | Encre (contraste AA) |
|---|---|---|
| Maad-Mangue | `#FEEA56` | Forêt |
| Bissap-Menthe | `#A0477B` | Écume |
| Ditax | `#E6FE85` | Forêt |
| Orange | `#FA9F01` | Forêt |
| Bouye-Gingembre | `#AAA6DE` | Forêt |
| Ananas | `#FAD745` | Forêt |
| Tropical | `#FEBE57` | Forêt |

### Typographie
Une seule famille : **Bricolage Grotesque** (variable, OFL) — axes graisse 200–800, chasse 75–100, taille optique 12–96.
- Les formes légèrement irrégulières et les pièges à encre rappellent le lettrage taillé à la main du logotype, sans l'imiter.
- **Titres** : chasse 75, graisse 760–800, taille optique 96, interlignage 0,9, approche −0,02 em. C'est la version « affiche » de la famille.
- **Chiffres de contenance** : chasse 75, graisse 800, tailles extrêmes (jusqu'à 38 vw), comme les « LA 1,5L » des films.
- **Texte courant** : chasse 100, graisse 400, taille optique 14, 17–18 px, interlignage 1,55, 60–70 caractères par ligne.
- Pas de capitales espacées pour les labels, pas d'italique d'accent. Les mots en wolof de la marque (« Tey mu neex », « Dooleel sunu baykat yi ») sont composés tels quels, sans effet.

Échelle (ratio 1,333 — quarte) : 13 · 15 · 17 · 22 · 30 · 40 · 53 · 71 · 94 · 126 px, avec `clamp()` pour le mobile.

### Mise en page
- Grille 12 colonnes, gouttière 24 px, marges `clamp(20px, 5vw, 72px)`.
- Scènes plein écran (`100svh`) ; texte ferré à gauche, ancré au tiers inférieur ; produit au centre-droit.
- Asymétrie maîtrisée : un bloc dense contre un grand vide, jamais trois colonnes égales.

```
A01  ┌──────────────────────────────────────┐
     │ logo                         ☰ pro  │
     │                                      │
     │  [fond : caustiques, rais, bulles]   │
     │   NATU[bouteille 3D]RELLE            │
     │                     comme j'aime.    │
     │   Puisée au cœur…  produits  ↓ source│
     └──────────────────────────────────────┘
A02  ┌───────────────┬──────────────────────┐
     │ Titre  ▒▒▒▒▒  │   [séquence 1 L]     │  (épinglé, scrub)
     │ ligne 1 ▒▒    │   bouteille du noir  │
     └───────────────┴──────────────────────┘
A03  ┌────┬────────────────────────┬────────┐
     │jauge│   [film du format]    │ 1,5 L  │
     │ 10 │                        │ l'inc. │
     │ 1,5│                        │        │
     └────┴────────────────────────┴────────┘
```

### L'élément signature : le trait d'or
Le trait jaune qui traverse les films de la marque (1 L, 1,5 L, 10 L) et les visuels « Notre histoire » devient le fil conducteur du site : un tracé SVG qui se dessine au scroll entre la bouteille et les formats, puis revient au final. C'est la seule audace graphique ; le reste reste sobre.

## 3. Principes
1. **Le produit est le personnage principal.** Jamais redessiné, jamais déformé ; uniquement des ressources officielles. Les mouvements sont des translations, échelles et rotations planes de l'image d'origine.
2. **Le paysage avant le discours.** Chaque chapitre s'ouvre sur une image, puis une phrase.
3. **La couleur vient des emballages.** Aucun dégradé décoratif ; les transitions chromatiques passent d'une couleur relevée à une autre.
4. **Une audace, pas dix.** Le trait d'or, la séquence 1 L et l'explorateur de saveurs portent l'émotion. Les autres sections sont calmes.
5. **Tout est lisible sans animation.** Les animations révèlent, elles ne cachent pas.

## 4. Révision du plan face aux réflexes génériques

| Réflexe évité | Ce qui a été changé |
|---|---|
| Fond crème + serif + accent terracotta | Blanc froid « Écume », famille grotesque unique, accent jaune tiré des campagnes |
| Noir profond + une couleur acide | Le « noir » est le vert Forêt issu du logo ; la seule scène sombre (A02) vient de la vidéo officielle |
| Grille de cards SaaS | Formats en **jauge verticale** ; saveurs en **plateau coloré** ; engagements en **collage éditorial** de photos réelles |
| Sur-titres en capitales espacées au-dessus de chaque titre | Supprimés. Seule la frise SODECA est numérotée, car c'est une vraie chronologie |
| Apparition fondu + glissement identique à chaque section | Une orchestration d'ouverture, trois scènes pilotées au scroll, interactions déclenchées par l'utilisateur ; le reste est statique |
| 3D décorative | Révisé le 27/11/2026 à la demande de Majeli Connect : la 3D est construite **uniquement à partir des vrais détourages** (révolution de la silhouette mesurée, photo projetée telle quelle ; brique = photo officielle sur un volume), avec une rotation limitée pour que l'étiquette reste celle de la photo. Utilisée en A01, A04, A05 (carrousel des six briques), E01, G02, J01 (éventail), J02 et sur les fiches Le Jus |

## 5. Système d'animation

| Type | Outil | Usage |
|---|---|---|
| Orchestration d'ouverture | GSAP timeline | A01 uniquement : la lumière se lève, les lettres sortent de l'eau, la bouteille monte ; aucun écran de chargement |
| Scènes scrubbées | GSAP ScrollTrigger (`scrub: 0.6`, pin) | A02 séquence 1 L, A04 bascule de lumière, A05 éventail de saveurs |
| Défilement doux | Lenis (`lerp 0.1`), synchronisé sur le ticker GSAP | Desktop ; désactivé en mouvement réduit |
| Interactions | GSAP (tweens courts 0,5–0,7 s) + CSS | Sélecteur de formats, sélecteur de saveurs, menus |
| Particules | Canvas 2D | Bulles (A04), gouttes (A02) ; suspendues hors écran |
| Vidéo | `<video muted playsinline>` | Boucles courtes, jouées uniquement à l'écran |

Courbes : `expo.out` pour les révélations (0,9 s), `power3.inOut` pour les transitions de scène, `none` pour les scrubs.
Propriétés animées : `transform`, `opacity`, `clip-path` uniquement (conformément au skill *animation-performance*).

### Mouvement réduit (`prefers-reduced-motion`)
Pas de Lenis, pas d'épinglage, séquence figée sur sa dernière image, vidéos remplacées par leur poster, tous les contenus visibles d'emblée.

## 6. Responsive
- Mobile pensé à part : compositions verticales, produit au-dessus du texte, jamais derrière.
- Séquence 1 L : 36 images de 560 px au lieu de 72 de 900 px.
- Éventail de saveurs : défilement horizontal natif avec `scroll-snap` au lieu de l'épinglage.
- Titres plafonnés via `clamp()` pour rester lisibles à 360 px.
- `100svh` pour les scènes, `env(safe-area-inset-*)` pour la barre et le menu.
