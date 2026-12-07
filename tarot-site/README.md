# Les Arcanes de Séléné — site one-page « tarot vivant »

Site vitrine immersif pour une praticienne de soins énergétiques et de médiumnité.
React 18 · Tailwind CSS 3 · Three.js / React Three Fiber · Framer Motion · Vite.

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
| Boule de cristal 3D : brume volumétrique (raymarching GLSL), paillettes, socle doré, suit la souris, s'agite au survol, s'ouvre au clic ou au scroll, gyroscope sur mobile | `src/three/CrystalScene.jsx` |
| Hero, titre révélé lettre à lettre, bouton « Tirer ma carte », chargement différé de la 3D | `src/components/Hero.jsx` |
| Boule de secours en CSS (chargement, pas de WebGL, mouvement réduit) | `src/components/CssCrystalBall.jsx` |
| Sections-cartes 0 à VI, distribuées au scroll | `src/components/TarotSection.jsx`, `Sections.jsx` |
| Mini-tirage (3 cartes, message du jour) | `src/components/Tirage.jsx` |
| Grille tarifaire en éventail, flip 3D, halo, « Réserver cette carte » | `src/components/Tarifs.jsx` |
| Témoignages qui défilent | `src/components/Testimonials.jsx` |
| Formulaire de réservation (pré-rempli depuis les cartes) | `src/components/Contact.jsx` |
| Curseur étoile + traînée, poussière d'étoiles | `Cursor.jsx`, `StarDust.jsx` |
| Sons (bol tibétain, carillon) synthétisés en Web Audio, coupés par défaut | `src/lib/sound.jsx` |
| Illustrations symboliques SVG (soleil, lune, étoile…) | `src/components/Symbols.jsx` |
| **Tous les textes, tarifs, témoignages** | `src/data/content.js` |

## Personnaliser

- **Textes et prix** : tout est dans `src/data/content.js`.
- **Couleurs et polices** : `tailwind.config.js` (night, gold, amethyst, bordeaux, parchment).
- **Portrait** : remplacer le SVG stylisé dans `Praticienne` (`Sections.jsx`) par une `<img>` avec un `alt` descriptif.
- **Formulaire** : sans backend, il ouvre un e-mail pré-rempli. Pour un vrai envoi, brancher Formspree,
  Netlify Forms ou une API dans `submit()` de `Contact.jsx`.
- **SEO** : titre, description, Open Graph et données structurées dans `index.html` (adapter l'URL et l'image OG).

## Performance et accessibilité

- three.js (~240 Ko gzip) n'est téléchargé qu'après le premier affichage, et jamais si WebGL manque
  ou si `prefers-reduced-motion` est actif. Le rendu 3D se met en pause hors écran.
- Version allégée sur mobile / petites machines : moins de pas de raymarching, moins d'octaves de bruit,
  résolution plafonnée, pas d'antialiasing.
- Mouvement réduit respecté partout (Framer Motion `reducedMotion="user"`, CSS, pas de curseur ni d'étoiles animées).
- Curseur personnalisé uniquement avec souris/trackpad ; navigation clavier complète, lien d'évitement,
  libellés ARIA sur les cartes, contrastes or/parchemin sur nuit ≥ 7:1.
- Les textes évitent toute promesse médicale ; un avertissement figure dans « Les Soins » et en pied de page.
