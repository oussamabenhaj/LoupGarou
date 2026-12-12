// ----------------------------------------------------------------------
// Petites aides pour sauvegarder dans le localStorage
// ----------------------------------------------------------------------

export const STORAGE_KEYS = {
  participants: 'lg-participants',
  setup: 'lg-game-setup',
  game: 'lg-game',
};

export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // stockage plein ou indisponible : on ignore
  }
}

const AVATAR_COLORS = [
  '#E53935',
  '#7E57C2',
  '#29B6F6',
  '#66BB6A',
  '#FF8F00',
  '#EC407A',
  '#8D6E63',
  '#26A69A',
];

export function avatarColor(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash = (hash * 31 + name.charCodeAt(i)) % 100003;
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}
