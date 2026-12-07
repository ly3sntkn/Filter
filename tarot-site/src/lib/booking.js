/** Petit bus d'événement : un bouton « Réserver » n'importe où pré-remplit le formulaire de contact. */
export const BOOK_EVENT = 'arcanes:book';

export function book(prestation, message = '') {
  window.dispatchEvent(new CustomEvent(BOOK_EVENT, { detail: { prestation, message } }));
  document.getElementById('etoiles')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
