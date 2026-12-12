import { ROLES } from './roles';

// ----------------------------------------------------------------------
// Préparation d'une partie
// ----------------------------------------------------------------------

export const MIN_PLAYERS = 4;
export const MAX_PLAYERS = 24;

/** Rôles toujours présents (sélectionnés par défaut, non désélectionnables). */
export const REQUIRED_ROLES = ['loup-garou', 'villageois'];

/** Les Amoureux ne sont pas une carte : ils sont désignés par Cupidon. */
export const SELECTABLE_ROLES = ROLES.filter((role) => role.slug !== 'amoureux');

export function suggestedWolves(playerCount) {
  return Math.max(1, Math.floor(playerCount / 4));
}

export function createDefaultSetup(playerCount = 8) {
  return {
    step: 0,
    playerCount,
    wolfCount: suggestedWolves(playerCount),
    selectedRoles: [...REQUIRED_ROLES],
    players: Array(playerCount).fill(''),
  };
}

/** Rôles spéciaux choisis (hors Loup-Garou et Villageois). */
export function getSpecialRoles(selectedRoles) {
  return selectedRoles.filter((slug) => !REQUIRED_ROLES.includes(slug));
}

/**
 * Composition finale : il faut au moins 1 villageois,
 * donc loups + rôles spéciaux <= joueurs - 1.
 */
export function getComposition({ playerCount, wolfCount, selectedRoles }) {
  const specials = getSpecialRoles(selectedRoles);
  const villagers = playerCount - wolfCount - specials.length;

  return {
    wolves: wolfCount,
    specials,
    villagers,
    maxWolves: Math.max(1, playerCount - 1 - specials.length),
    freeSlots: Math.max(0, villagers - 1),
    valid: wolfCount >= 1 && villagers >= 1,
  };
}

/** Remet la configuration dans un état cohérent après un changement. */
export function normalizeSetup(setup) {
  const playerCount = Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, setup.playerCount));

  let specials = getSpecialRoles(setup.selectedRoles);
  let wolfCount = Math.max(1, setup.wolfCount);

  // Trop de rôles spéciaux : on retire les derniers ajoutés
  while (specials.length > 0 && wolfCount + specials.length > playerCount - 1) {
    if (wolfCount > 1) wolfCount -= 1;
    else specials = specials.slice(0, -1);
  }
  wolfCount = Math.min(wolfCount, Math.max(1, playerCount - 1 - specials.length));

  // Liste des noms à la bonne taille (on garde ceux déjà saisis)
  const players = Array.from({ length: playerCount }, (_, i) => setup.players[i] ?? '');

  return {
    ...setup,
    playerCount,
    wolfCount,
    selectedRoles: [...REQUIRED_ROLES, ...specials],
    players,
  };
}

/** Vérifie les noms : tous remplis et sans doublon. Renvoie un tableau d'erreurs par index. */
export function validateNames(players) {
  const seen = {};
  players.forEach((name) => {
    const key = name.trim().toLowerCase();
    if (key) seen[key] = (seen[key] || 0) + 1;
  });

  return players.map((name) => {
    const key = name.trim().toLowerCase();
    if (!key) return 'Nom requis';
    if (seen[key] > 1) return 'Nom déjà utilisé';
    return '';
  });
}

// ----------------------------------------------------------------------
// Distribution des cartes
// ----------------------------------------------------------------------

function shuffle(list) {
  const array = [...list];
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

/** Paquet de cartes (slugs) correspondant à la composition. */
export function buildDeck(setup) {
  const { wolves, specials, villagers } = getComposition(setup);
  return [...Array(wolves).fill('loup-garou'), ...specials, ...Array(villagers).fill('villageois')];
}

/**
 * Crée la partie : mélange le paquet et donne une carte à chaque joueur.
 * phase : 'reveal' (chacun découvre sa carte) → 'done' (bouton Start) → 'started'
 */
export function dealGame(setup) {
  const deck = shuffle(buildDeck(setup));

  return {
    phase: 'reveal',
    revealIndex: 0,
    players: setup.players.map((name, i) => ({ name: name.trim(), role: deck[i], alive: true })),
    wolfCount: setup.wolfCount,
    selectedRoles: setup.selectedRoles,
    createdAt: new Date().toISOString(),
  };
}
