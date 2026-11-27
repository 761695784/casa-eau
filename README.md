# La Casamançaise — expérience immersive (concept non officiel)

Proposition de refonte conçue par **Majeli Connect**. Ce projet n'est ni commandé ni validé par la SODECA.

## Lancer le projet

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Si la page s'affiche sans styles en développement (polices système, mise en page brute) : arrêter `npm run dev`, supprimer le dossier `.next/`, relancer. Turbopack peut servir une ancienne version de `app/globals.css` en cache.

Protection de la démonstration en ligne : définir `DEMO_USER` et `DEMO_PASSWORD` (Basic Auth via `proxy.ts`). Le site est en `noindex` tant que `DEMO_MODE` vaut `true` dans `lib/seo/metadata.ts`.

## Contenu
- Accueil immersif (scènes A01 → A11), univers Eau minérale, Eau gazeuse et Le Jus, 5 fiches eau et 8 fiches saveurs.
- Groupe (histoire, savoir-faire, La voix de l'eau, QHSE), engagements RSE et actualités filtrables (56 articles, liens vers les originaux), témoignages, médiathèque, carrières, espace professionnel, contact, pages légales.
- Produits en 3D construits uniquement à partir des vrais détourages, avec repli photo.
- Formulaires de démonstration : aucune donnée n'est transmise.

## Documentation
- `CLAUDE.md` — règles permanentes du projet
- `docs/source-audit.md` — audit du site officiel, contradictions, contenus manquants, redirections
- `docs/assets-inventory.md` — inventaire des ressources et méthodes d'intégration
- `docs/creative-direction.md` — direction artistique et système d'animation
- `docs/site-architecture.md` — arborescence et navigation
- `docs/implementation-plan.md` — phases, répartition des skills, résultats de contrôle

## Ressources
Les originaux restent dans `CASAMANCAISE/` (non versionné). Les copies optimisées de `public/assets/` se régénèrent avec :

```bash
python3 scripts/optimize-assets.py CASAMANCAISE public/assets
```
