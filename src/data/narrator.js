import { getRoleBySlug } from './roles';

// ----------------------------------------------------------------------
// Moteur de jeu pour le meneur (narrateur)
//
// game.phase : 'night' → 'dawn' → 'day' → 'night' … → 'over'
// Les joueurs sont identifiés par leur index dans game.players.
// ----------------------------------------------------------------------

export const WOLF_ROLES = ['loup-garou', 'loup-garou-blanc'];

/** Rôles qui perdent leur pouvoir si l'Ancien est éliminé par le village. */
const POWER_ROLES = ['voyante', 'sorciere', 'salvateur', 'chasseur', 'petite-fille', 'ours'];

export const DEATH_CAUSES = {
  loups: { label: 'Dévoré par les Loups-Garous', icon: '🐺' },
  'loup-blanc': { label: 'Dévoré par le Loup-Garou Blanc', icon: '❄️' },
  sorciere: { label: 'Empoisonné par la Sorcière', icon: '☠️' },
  chagrin: { label: 'Mort de chagrin (amoureux)', icon: '💔' },
  chasseur: { label: 'Abattu par le Chasseur', icon: '🎯' },
  vote: { label: 'Éliminé par le village', icon: '⚖️' },
};

export const WINNERS = {
  village: {
    title: 'Le Village gagne !',
    text: 'Tous les Loups-Garous ont été éliminés.',
    icon: '🏡',
    color: '#4FC3F7',
  },
  loups: {
    title: 'Les Loups-Garous gagnent !',
    text: 'La meute a dévoré tout le village.',
    icon: '🐺',
    color: '#E53935',
  },
  'loup-blanc': {
    title: 'Le Loup-Garou Blanc gagne !',
    text: 'Il est le dernier survivant.',
    icon: '❄️',
    color: '#ECEFF1',
  },
  amoureux: {
    title: 'Les Amoureux gagnent !',
    text: 'Leur amour a triomphé de tout.',
    icon: '💞',
    color: '#F48FB1',
  },
  personne: {
    title: 'Personne ne gagne…',
    text: 'Le village est désert.',
    icon: '🪦',
    color: '#9E9E9E',
  },
};

// ----------------------------------------------------------------------
// Aides
// ----------------------------------------------------------------------

export const isWolfRole = (slug) => WOLF_ROLES.includes(slug);

export function withIndex(game) {
  return game.players.map((p, index) => ({ ...p, index }));
}

export function playersWithRoles(game, slugs) {
  return withIndex(game).filter((p) => slugs.includes(p.role));
}

export function hasRole(game, slug) {
  return game.players.some((p) => p.role === slug);
}

export function roleAlive(game, slug) {
  return game.players.some((p) => p.role === slug && p.alive);
}

/** Le rôle est vivant et n'a pas perdu son pouvoir. */
export function hasPower(game, slug) {
  return roleAlive(game, slug) && !(game.powersLost && POWER_ROLES.includes(slug));
}

export function playerName(game, index) {
  return game.players[index]?.name ?? '';
}

export function roleName(slug) {
  return getRoleBySlug(slug)?.name ?? slug;
}

export function aliveCount(game) {
  return game.players.filter((p) => p.alive).length;
}

// ----------------------------------------------------------------------
// Démarrage et nuit
// ----------------------------------------------------------------------

export function startGame(game) {
  return {
    ...game,
    phase: 'night',
    night: 1,
    stepIndex: 0,
    actions: {},
    lovers: null,
    lastProtected: null,
    potions: { life: true, death: true },
    ancienHit: false,
    powersLost: false,
    hunterQueue: [],
    dawn: null,
    day: null,
    winner: null,
    log: [],
  };
}

export function startNight(game) {
  return {
    ...game,
    phase: 'night',
    night: game.night + 1,
    stepIndex: 0,
    actions: {},
    dawn: null,
    day: null,
  };
}

/** Infos d'affichage de chaque étape de la nuit. */
export const NIGHT_STEPS = {
  sleep: {
    icon: '🌙',
    title: 'Le village s’endort',
    wake: 'La nuit tombe sur le village. Tout le monde ferme les yeux…',
  },
  cupidon: {
    role: 'cupidon',
    roles: ['cupidon'],
    title: 'Cupidon se réveille',
    wake: 'Cupidon, réveille-toi. Désigne les deux joueurs qui tomberont amoureux.',
    end: 'Cupidon, rendors-toi.',
  },
  amoureux: {
    role: 'amoureux',
    title: 'Les Amoureux se réveillent',
    wake: 'Je vais toucher les deux amoureux… Amoureux, réveillez-vous, regardez-vous et reconnaissez-vous.',
    end: 'Amoureux, rendormez-vous.',
  },
  salvateur: {
    role: 'salvateur',
    roles: ['salvateur'],
    title: 'Le Salvateur se réveille',
    wake: 'Salvateur, réveille-toi. Qui veux-tu protéger cette nuit ?',
    end: 'Salvateur, rendors-toi.',
  },
  voyante: {
    role: 'voyante',
    roles: ['voyante'],
    title: 'La Voyante se réveille',
    wake: 'Voyante, réveille-toi. De quel joueur veux-tu connaître le rôle ?',
    end: 'Voyante, rendors-toi.',
  },
  loups: {
    role: 'loup-garou',
    roles: WOLF_ROLES,
    title: 'Les Loups-Garous se réveillent',
    wake: 'Loups-Garous, réveillez-vous. Mettez-vous d’accord et désignez votre victime.',
    end: 'Loups-Garous, rendormez-vous.',
  },
  'loup-blanc': {
    role: 'loup-garou-blanc',
    roles: ['loup-garou-blanc'],
    title: 'Le Loup-Garou Blanc se réveille',
    wake: 'Loup-Garou Blanc, réveille-toi. Veux-tu dévorer l’un des Loups-Garous ?',
    end: 'Loup-Garou Blanc, rendors-toi.',
  },
  sorciere: {
    role: 'sorciere',
    roles: ['sorciere'],
    title: 'La Sorcière se réveille',
    wake: 'Sorcière, réveille-toi. Voici la victime de cette nuit… Veux-tu utiliser une potion ?',
    end: 'Sorcière, rendors-toi.',
  },
};

/** Liste ordonnée des étapes de la nuit en cours. */
export function getNightSteps(game) {
  const steps = ['sleep'];
  if (game.night === 1 && hasRole(game, 'cupidon')) steps.push('cupidon', 'amoureux');
  if (hasRole(game, 'salvateur')) steps.push('salvateur');
  if (hasRole(game, 'voyante')) steps.push('voyante');
  steps.push('loups');
  if (hasRole(game, 'loup-garou-blanc') && game.night % 2 === 0) steps.push('loup-blanc');
  if (hasRole(game, 'sorciere')) steps.push('sorciere');
  return steps;
}

/** Joueurs concernés par l'étape (pour afficher leurs noms). */
export function stepPlayers(game, step) {
  if (step === 'amoureux') {
    return (game.lovers ?? []).map((i) => ({ ...game.players[i], index: i }));
  }
  const info = NIGHT_STEPS[step];
  return info?.roles ? playersWithRoles(game, info.roles) : [];
}

/** Le rôle de l'étape peut-il agir ? (sinon on l'appelle quand même, pour le suspense) */
export function stepStatus(game, step) {
  switch (step) {
    case 'sleep':
      return { active: true };
    case 'cupidon':
      return roleAlive(game, 'cupidon')
        ? { active: true }
        : { active: false, reason: 'Cupidon est mort.' };
    case 'amoureux':
      return game.lovers ? { active: true } : { active: false, reason: 'Aucun couple désigné.' };
    case 'loups':
      return WOLF_ROLES.some((r) => roleAlive(game, r))
        ? { active: true }
        : { active: false, reason: 'Tous les loups sont morts.' };
    case 'loup-blanc':
      return roleAlive(game, 'loup-garou-blanc')
        ? { active: true }
        : { active: false, reason: 'Le Loup-Garou Blanc est mort.' };
    default: {
      if (!roleAlive(game, step))
        return { active: false, reason: `${roleName(step)} est mort(e).` };
      if (!hasPower(game, step))
        return { active: false, reason: 'Pouvoir perdu (l’Ancien a été éliminé par le village).' };
      if (step === 'sorciere' && !game.potions.life && !game.potions.death) {
        return { active: false, reason: 'La Sorcière a utilisé ses deux potions.' };
      }
      return { active: true };
    }
  }
}

/** Peut-on passer à l'étape suivante ? */
export function canValidateStep(game, step) {
  if (!stepStatus(game, step).active) return true;
  if (step === 'cupidon') return game.lovers?.length === 2;
  if (step === 'loups') return game.actions.wolfVictim != null;
  return true;
}

// ----------------------------------------------------------------------
// Morts (avec réactions en chaîne : amoureux, chasseur)
// ----------------------------------------------------------------------

export function applyDeaths(game, kills) {
  const players = game.players.map((p) => ({ ...p }));
  const hunterQueue = [...(game.hunterQueue ?? [])];
  const queue = [...kills];
  const deaths = [];

  while (queue.length) {
    const { index, cause } = queue.shift();
    const player = players[index];
    if (player?.alive) {
      player.alive = false;
      deaths.push({ index, cause });

      if (game.lovers?.includes(index)) {
        const other = game.lovers.find((i) => i !== index);
        if (players[other]?.alive) queue.push({ index: other, cause: 'chagrin' });
      }
      if (player.role === 'chasseur' && !game.powersLost) hunterQueue.push(index);
    }
  }

  return { game: { ...game, players, hunterQueue }, deaths };
}

export function describeDeaths(game, deaths) {
  return deaths.map(
    ({ index, cause }) =>
      `${DEATH_CAUSES[cause].icon} ${playerName(game, index)} (${roleName(game.players[index].role)}) — ${DEATH_CAUSES[cause].label.toLowerCase()}`
  );
}

function addLog(game, label, icon, lines) {
  return {
    ...game,
    log: [...(game.log ?? []), { id: `${label}-${(game.log ?? []).length}`, label, icon, lines }],
  };
}

// ----------------------------------------------------------------------
// Fin de la nuit → aube
// ----------------------------------------------------------------------

/** L'ours grogne-t-il ? (un loup est assis juste à côté du Montreur d'Ours) */
export function computeGrowl(game) {
  if (!hasPower(game, 'ours')) return null;
  const alive = withIndex(game).filter((p) => p.alive);
  const pos = alive.findIndex((p) => p.role === 'ours');
  if (pos === -1 || alive.length < 2) return null;
  const left = alive[(pos - 1 + alive.length) % alive.length];
  const right = alive[(pos + 1) % alive.length];
  return isWolfRole(left.role) || isWolfRole(right.role);
}

export function resolveNight(game) {
  const a = game.actions;
  const lines = [];
  const kills = [];
  let next = { ...game, potions: { ...game.potions } };

  if (game.night === 1 && game.lovers) {
    lines.push(
      `💘 Couple : ${playerName(game, game.lovers[0])} ❤️ ${playerName(game, game.lovers[1])}`
    );
  }
  if (a.protect != null) lines.push(`🛡️ Le Salvateur protège ${playerName(game, a.protect)}`);
  if (a.seer != null) {
    lines.push(
      `🔮 La Voyante découvre ${playerName(game, a.seer)} : ${roleName(game.players[a.seer].role)}`
    );
  }

  if (a.wolfVictim != null) {
    const victim = game.players[a.wolfVictim];
    lines.push(`🐺 Les loups attaquent ${victim.name}`);
    if (a.protect === a.wolfVictim) {
      lines.push(`🛡️ ${victim.name} est sauvé par le Salvateur`);
    } else if (a.witchSave) {
      lines.push(`🧪 ${victim.name} est sauvé par la potion de vie`);
    } else if (victim.role === 'ancien' && !next.ancienHit) {
      next.ancienHit = true;
      lines.push(`👴 ${victim.name} (Ancien) résiste à l’attaque`);
    } else {
      kills.push({ index: a.wolfVictim, cause: 'loups' });
    }
  }
  if (a.whiteVictim != null) {
    lines.push(`❄️ Le Loup Blanc dévore ${playerName(game, a.whiteVictim)}`);
    kills.push({ index: a.whiteVictim, cause: 'loup-blanc' });
  }
  if (a.witchKill != null) {
    lines.push(`☠️ La Sorcière empoisonne ${playerName(game, a.witchKill)}`);
    kills.push({ index: a.witchKill, cause: 'sorciere' });
  }

  if (a.witchSave) next.potions.life = false;
  if (a.witchKill != null) next.potions.death = false;
  next.lastProtected = a.protect ?? null;

  const result = applyDeaths(next, kills);
  next = result.game;

  const growl = computeGrowl(next);
  if (growl != null) lines.push(growl ? '🐻 L’ours grogne !' : '🐻 L’ours reste silencieux');
  if (!result.deaths.length) lines.push('✨ Personne n’est mort cette nuit');
  lines.push(...describeDeaths(next, result.deaths));

  next = addLog(next, `Nuit ${game.night}`, '🌙', lines);
  return { ...next, phase: 'dawn', dawn: { deaths: result.deaths, growl } };
}

// ----------------------------------------------------------------------
// Chasseur et vote
// ----------------------------------------------------------------------

/** Le chasseur en attente tire sur `target` (ou personne si null). */
export function hunterShoot(game, target, where) {
  const [hunter, ...rest] = game.hunterQueue;
  let next = { ...game, hunterQueue: rest };
  let deaths = [];

  if (target != null) {
    const result = applyDeaths(next, [{ index: target, cause: 'chasseur' }]);
    next = result.game;
    deaths = result.deaths;
  }

  const lines =
    target != null
      ? [
          `🎯 ${playerName(game, hunter)} (Chasseur) tire sur ${playerName(game, target)}`,
          ...describeDeaths(next, deaths),
        ]
      : [`🎯 ${playerName(game, hunter)} (Chasseur) ne tire sur personne`];
  next = addLog(next, where === 'day' ? `Jour ${game.night}` : `Aube ${game.night}`, '🎯', lines);

  // on ajoute les morts à l'écran en cours
  if (where === 'day') next.day = { ...next.day, deaths: [...(next.day?.deaths ?? []), ...deaths] };
  else next.dawn = { ...next.dawn, deaths: [...(next.dawn?.deaths ?? []), ...deaths] };

  return next;
}

export function startDay(game) {
  return { ...game, phase: 'day', day: { voted: false, deaths: [] } };
}

export function applyVote(game, target) {
  let next = { ...game };
  const lines = [];

  if (target == null) {
    lines.push('⚖️ Le village n’élimine personne');
    next = addLog(next, `Jour ${game.night}`, '☀️', lines);
    return { ...next, day: { voted: true, target: null, deaths: [] } };
  }

  if (game.players[target].role === 'ancien') {
    next.powersLost = true;
    lines.push(
      '👴 L’Ancien a été éliminé par le village : les villageois perdent leurs pouvoirs !'
    );
  }

  const result = applyDeaths(next, [{ index: target, cause: 'vote' }]);
  next = result.game;
  lines.unshift(...describeDeaths(next, result.deaths));
  next = addLog(next, `Jour ${game.night}`, '☀️', lines);

  return { ...next, day: { voted: true, target, deaths: result.deaths } };
}

// ----------------------------------------------------------------------
// Victoire
// ----------------------------------------------------------------------

export function checkWinner(game) {
  const alive = withIndex(game).filter((p) => p.alive);
  if (!alive.length) return 'personne';

  const wolves = alive.filter((p) => isWolfRole(p.role));
  const others = alive.filter((p) => !isWolfRole(p.role));

  // Couple mixte (loup + non-loup) : il gagne s'il est seul en vie
  if (game.lovers && alive.length === 2 && game.lovers.every((i) => game.players[i].alive)) {
    const mixed =
      game.lovers.some((i) => isWolfRole(game.players[i].role)) &&
      game.lovers.some((i) => !isWolfRole(game.players[i].role));
    if (mixed) return 'amoureux';
  }

  if (!wolves.length) return 'village';
  if (alive.length === 1 && alive[0].role === 'loup-garou-blanc') return 'loup-blanc';
  if (!others.length && !wolves.some((p) => p.role === 'loup-garou-blanc')) return 'loups';

  return null;
}

/** À appeler après l'aube ou le jour : fin de partie ou on continue. */
export function endPhase(game, nextPhase) {
  const winner = checkWinner(game);
  if (winner) {
    const w = WINNERS[winner];
    return addLog({ ...game, phase: 'over', winner }, 'Fin de partie', w.icon, [w.title]);
  }
  return nextPhase(game);
}
