// Tous les textes d'exemple du site. Remplacez-les librement : les composants ne font que les lire.

export const PRACTITIONER = {
  name: 'Séléné Valmont',
  city: 'Lyon',
  email: 'bonjour@arcanes-selene.fr',
  phone: '06 00 00 00 00',
  instagram: '@arcanes.selene',
};

export const NAV = [
  { id: 'le-fou', numeral: '0', label: 'Le Fou' },
  { id: 'praticienne', numeral: 'I', label: 'La Praticienne' },
  { id: 'soins', numeral: 'II', label: 'Les Soins' },
  { id: 'mediumnite', numeral: 'III', label: 'La Médiumnité' },
  { id: 'tarifs', numeral: 'IV', label: 'Les Tarifs' },
  { id: 'temoignages', numeral: 'V', label: 'Témoignages' },
  { id: 'etoiles', numeral: 'VI', label: 'Les Étoiles' },
];

export const SOINS = [
  {
    numeral: 'I',
    name: 'Reiki',
    symbol: 'hand',
    text: "Une imposition des mains douce, sans contact ou presque. L'énergie circule là où elle est attendue ; toi, tu n'as qu'à recevoir.",
    duration: '1 h',
  },
  {
    numeral: 'II',
    name: "Nettoyage d'aura",
    symbol: 'aura',
    text: "On dépose ce qui ne t'appartient pas : fatigues accumulées, regards lourds, empreintes d'un lieu. Tu repars plus léger·e, plus net·te.",
    duration: '50 min',
  },
  {
    numeral: 'III',
    name: 'Rééquilibrage des chakras',
    symbol: 'chakras',
    text: "Des racines à la couronne, j'écoute chaque centre d'énergie et j'accompagne l'harmonie entre eux, au son du bol et du souffle.",
    duration: '1 h 15',
  },
  {
    numeral: 'IV',
    name: 'Soin lunaire',
    symbol: 'moon',
    text: "Un rituel aligné sur la phase de la lune : semer à la nouvelle lune, libérer à la pleine. Un moment pour toi, rien que pour toi.",
    duration: '1 h',
  },
];

export const MEDIUMNITE = [
  {
    title: 'Les messages',
    text: "Parfois, une présence aimée a quelque chose à déposer. Je transmets avec délicatesse, sans rien forcer : ce qui vient, vient.",
  },
  {
    title: 'La guidance',
    text: "Une question, un carrefour, un doute. Les cartes et mon ressenti éclairent les chemins possibles — la décision t'appartient toujours.",
  },
  {
    title: 'À distance',
    text: "L'énergie ne connaît pas les kilomètres. Par visio ou par téléphone, la séance garde la même profondeur qu'au cabinet.",
  },
];

// Grille tarifaire : chaque prestation = une carte (numéro = arcane majeur réel)
export const TARIFS = [
  {
    id: 'papesse',
    numeral: 'II',
    arcane: 'La Papesse',
    symbol: 'papesse',
    prestation: 'Consultation à distance',
    duration: '45 min · visio ou téléphone',
    price: '60 €',
    details: 'Guidance et lecture intuitive, où que tu sois. Un compte rendu écrit t\'est envoyé après la séance.',
  },
  {
    id: 'temperance',
    numeral: 'XIV',
    arcane: 'La Tempérance',
    symbol: 'temperance',
    prestation: 'Rééquilibrage des chakras',
    duration: '1 h 15 · au cabinet',
    price: '85 €',
    details: 'Écoute des sept centres, bols chantants et harmonisation. Pour retrouver ton propre rythme.',
  },
  {
    id: 'etoile',
    numeral: 'XVII',
    arcane: "L'Étoile",
    symbol: 'star',
    prestation: 'Pack 3 séances',
    duration: '3 × 1 h · sur 2 mois',
    price: '190 €',
    details: 'Un chemin en trois étapes, soins et guidance mêlés, pour accompagner une transition en douceur.',
  },
  {
    id: 'lune',
    numeral: 'XVIII',
    arcane: 'La Lune',
    symbol: 'moon',
    prestation: 'Soin énergétique',
    duration: '1 h · au cabinet',
    price: '70 €',
    details: 'Reiki, nettoyage d\'aura ou soin lunaire, selon ce que ton énergie demande ce jour-là.',
  },
  {
    id: 'soleil',
    numeral: 'XIX',
    arcane: 'Le Soleil',
    symbol: 'sun',
    prestation: 'Médiumnité',
    duration: '45 min · cabinet ou distance',
    price: '80 €',
    details: 'Messages, contact avec les défunts, guidance. Avec bienveillance, sans jamais rien imposer.',
  },
];

// Mini-tirage : arcanes possibles et leur message du jour
export const ORACLE = [
  { numeral: 'XVII', name: "L'Étoile", symbol: 'star', message: "Ce qui s'est abîmé est déjà en train de se réparer. Aujourd'hui, autorise-toi l'espoir : il n'est pas naïf, il est une direction." },
  { numeral: 'XVIII', name: 'La Lune', symbol: 'moon', message: "Tout n'a pas besoin d'être clair pour être juste. Écoute ce rêve, cette intuition un peu floue : elle sait des choses." },
  { numeral: 'XIX', name: 'Le Soleil', symbol: 'sun', message: "Une joie simple t'attend aujourd'hui. Ne la remets pas à plus tard ; elle a besoin que tu la remarques pour grandir." },
  { numeral: 'II', name: 'La Papesse', symbol: 'papesse', message: "La réponse que tu cherches dehors est déjà écrite en toi. Prends dix minutes de silence : elle remontera d'elle-même." },
  { numeral: 'XIV', name: 'La Tempérance', symbol: 'temperance', message: "Ni trop, ni trop peu. Aujourd'hui, la douceur est une force : ralentis là où tu forces, ose là où tu retiens." },
  { numeral: '0', name: 'Le Fou', symbol: 'fool', message: "Un premier pas sans carte ni boussole ? C'est peut-être exactement ce qu'il faut. Fais confiance à ton élan." },
  { numeral: 'XXI', name: 'Le Monde', symbol: 'world', message: "Un cycle se referme avec grâce. Remercie ce qui a été ; un espace nouveau s'ouvre devant toi." },
  { numeral: 'III', name: "L'Impératrice", symbol: 'venus', message: "Ta créativité réclame un peu de place. Un geste, une couleur, un mot : laisse quelque chose naître de tes mains." },
  { numeral: 'IX', name: "L'Hermite", symbol: 'lantern', message: "Retire-toi un instant du bruit. Ta propre lanterne éclaire bien plus loin que tu ne le crois." },
];

export const TEMOIGNAGES = [
  { name: 'Camille', city: 'Lyon', arcane: 'La Lune', text: "Je suis arrivée épuisée, je suis repartie avec la sensation d'avoir posé un sac de pierres. Séléné a une présence rare, douce et juste." },
  { name: 'Inès', city: 'Bordeaux', arcane: 'La Papesse', text: "Consultation à distance et pourtant, j'ai senti chaque mot. Les messages étaient précis, sans jamais rien m'imposer." },
  { name: 'Thomas', city: 'Annecy', arcane: 'Le Soleil', text: "J'étais sceptique. J'ai reçu un message de ma grand-mère avec un détail que personne ne pouvait connaître. Merci, du fond du cœur." },
  { name: 'Léa', city: 'Lyon', arcane: 'La Tempérance', text: "Le rééquilibrage des chakras m'a offert un vrai moment de calme. Le son des bols résonne encore." },
  { name: 'Mathilde', city: 'Paris', arcane: "L'Étoile", text: "Le pack trois séances m'a accompagnée pendant une période de changement. Je me suis sentie tenue, écoutée, jamais jugée." },
  { name: 'Yasmine', city: 'Grenoble', arcane: "L'Hermite", text: "Un cabinet comme un cocon, une voix qui apaise. Je recommande les yeux fermés — c'est d'ailleurs comme ça qu'on y est le mieux." },
];
