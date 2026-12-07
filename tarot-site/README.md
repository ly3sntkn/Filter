# Les Arcanes de Séléné — site one-page, tarot éditorial

Site vitrine pour une praticienne de soins énergétiques et de médiumnité.
React 18 · Tailwind CSS 3 · Three.js (shader GLSL en raymarching) · Vite.

## Lancer

```bash
cd tarot-site
npm install
npm run dev       # http://localhost:5173
npm run build     # site statique dans dist/ (déployable tel quel : Netlify, Vercel, OVH…)
npm run preview
```

## Ce qu'il y a dedans

| Élément | Fichier |
| --- | --- |
| Forme de mercure liquide (raymarching GLSL, bruit simplex, lumière de studio) qui suit le pointeur avec inertie et devient œil, main, carte, puis se fond dans la pile des tarifs | `src/three/liquid.js` |
| Emplacements de la forme dans la mise en page, chargement différé, repli statique | `src/components/Morph.jsx` |
| Gravures SVG (2 couleurs), dos de carte, images statiques de la forme | `src/components/Engraving.jsx` |
| Sections 0 à VI, mise en page magazine | `src/components/Sections.jsx`, `Hero.jsx` |
| Mini-tirage (3 cartes, message du jour) | `src/components/Tirage.jsx` |
| Tarifs : pile décalée + retournement 3D au survol (desktop), une carte par écran + tap (mobile) | `src/components/Tarifs.jsx` |
| Témoignages, formulaire, navigation, sons optionnels | `Testimonials.jsx`, `Contact.jsx`, `Nav.jsx`, `src/lib/sound.jsx` |
| **Tous les textes, tarifs, témoignages** | `src/data/content.js` |

La forme se pose sur chaque élément `<MorphSlot shape="…">` (blob, eye, hand, card, melt) : pour
la déplacer, il suffit de déplacer l'emplacement dans la mise en page.

## Personnaliser

- **Textes et prix** : tout est dans `src/data/content.js`.
- **Couleurs et polices** : `tailwind.config.js` (night, gold, amethyst, bordeaux, parchment).
- **Portrait** : remplacer le SVG stylisé dans `Praticienne` (`Sections.jsx`) par une `<img>` avec un `alt` descriptif.
- **Formulaire** : sans backend, il ouvre un e-mail pré-rempli. Pour un vrai envoi, brancher Formspree,
  Netlify Forms ou une API dans `submit()` de `Contact.jsx`.
- **SEO** : titre, description, Open Graph et données structurées dans `index.html` (adapter l'URL et l'image OG).

## Performance, responsive et accessibilité

- three.js (~130 Ko gzip) n'est chargé qu'après le premier affichage. Résolution plafonnée à 1.5
  (1.25 et moins de pas de rendu sur mobile), rendu en pause si l'onglet est caché ou si la forme est hors écran.
- Sans WebGL, si le shader échoue ou si `prefers-reduced-motion` est actif : gravures statiques à la place.
- Le canvas est fixe, transparent, `pointer-events: none` et `touch-action: pan-y` : il ne bloque jamais le scroll.
- Vérifié à 360, 390, 768, 1024 et 1440 px : aucun défilement horizontal, cibles tactiles ≥ 44 px.
- Pas de survol nécessaire sur mobile : cartes et tirage au tap.
- Les textes évitent toute promesse médicale ; un avertissement figure dans « Les soins » et en pied de page.
