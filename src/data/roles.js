// ----------------------------------------------------------------------
// Données des rôles du jeu Loup-Garou
// ----------------------------------------------------------------------

const IMG = '/assets/images/carte';

export const TEAMS = {
  village: { label: 'Village', color: '#4FC3F7', icon: '🏡' },
  loups: { label: 'Loups-Garous', color: '#E53935', icon: '🐺' },
  solitaire: { label: 'Solitaire', color: '#E0E0E0', icon: '🌕' },
  amoureux: { label: 'Amoureux', color: '#F48FB1', icon: '💘' },
};

export const ROLES = [
  {
    slug: 'loup-garou',
    name: 'Loup-Garou',
    team: 'loups',
    image: `${IMG}/loup-garou.jpeg`,
    color: '#E53935',
    icon: '🐺',
    tagline: 'La nuit tombe… et la meute a faim.',
    description:
      "Le jour, il se cache parmi les villageois et participe aux débats comme si de rien n'était. La nuit, il se réveille avec les autres loups pour choisir ensemble une victime à dévorer. Son objectif : éliminer tous les villageois sans se faire démasquer.",
    power: 'Chaque nuit, les Loups-Garous se concertent en silence et désignent une victime.',
    goal: 'Éliminer tous les membres du village.',
    wakeUp: 'Chaque nuit',
    tips: [
      'Ne défendez pas trop ouvertement un autre loup.',
      'Votez parfois contre un allié pour paraître innocent.',
      'Ciblez en priorité les rôles qui parlent trop… comme la Voyante.',
    ],
  },
  {
    slug: 'villageois',
    name: 'Simple Villageois',
    team: 'village',
    image: `${IMG}/villageois.jpeg`,
    color: '#8D6E63',
    icon: '🧑‍🌾',
    tagline: 'Pas de pouvoir. Juste du flair et une fourche.',
    description:
      "Le Simple Villageois n'a aucun pouvoir spécial, mais il est le cœur du village. Sa seule arme est sa parole : observer, écouter, débusquer les mensonges et convaincre les autres de voter contre les bons suspects.",
    power: 'Aucun pouvoir nocturne. Il participe aux débats et au vote du jour.',
    goal: 'Démasquer et éliminer tous les Loups-Garous.',
    wakeUp: 'Jamais',
    tips: [
      'Observez qui vote avec qui : les loups se protègent souvent.',
      'Posez des questions, forcez les autres à se positionner.',
      "N'ayez pas peur de vous tromper : se taire profite aux loups.",
    ],
  },
  {
    slug: 'voyante',
    name: 'Voyante',
    team: 'village',
    image: `${IMG}/voyante.jpeg`,
    color: '#7E57C2',
    icon: '🔮',
    tagline: 'Sa boule de cristal ne ment jamais.',
    description:
      "Chaque nuit, la Voyante se réveille et peut découvrir la véritable identité d'un joueur de son choix. C'est l'atout le plus précieux du village… et la cible numéro un des loups si elle se révèle trop tôt.",
    power: 'Chaque nuit, elle désigne un joueur et le meneur lui montre sa carte.',
    goal: 'Guider le village vers les Loups-Garous.',
    wakeUp: 'Chaque nuit',
    tips: [
      'Restez discrète tant que vous n’avez pas trouvé un loup.',
      'Orientez les débats sans dévoiler votre rôle.',
      'Révélez-vous seulement si cela sauve le village.',
    ],
  },
  {
    slug: 'sorciere',
    name: 'Sorcière',
    team: 'village',
    image: `${IMG}/sorciere.jpeg`,
    color: '#66BB6A',
    icon: '🧪',
    tagline: 'Une potion pour sauver, une potion pour tuer.',
    description:
      "La Sorcière possède deux potions uniques : une potion de vie pour ressusciter la victime des loups, et une potion de mort pour éliminer un joueur de son choix. Chaque potion ne peut être utilisée qu'une seule fois dans la partie.",
    power:
      'Après le passage des loups, le meneur lui montre la victime. Elle peut la sauver, empoisonner quelqu’un, ou ne rien faire.',
    goal: 'Éliminer tous les Loups-Garous.',
    wakeUp: 'Chaque nuit',
    tips: [
      'Gardez la potion de mort pour un loup confirmé.',
      'Sauver la Voyante peut changer toute la partie.',
      'Vous pouvez utiliser les deux potions la même nuit.',
    ],
  },
  {
    slug: 'chasseur',
    name: 'Chasseur',
    team: 'village',
    image: `${IMG}/chasseur.jpeg`,
    color: '#FF8F00',
    icon: '🎯',
    tagline: 'Même à terre, il ne rate jamais sa cible.',
    description:
      "Le Chasseur dort paisiblement… jusqu'à sa mort. Lorsqu'il est éliminé, que ce soit par les loups ou par le vote du village, il tire immédiatement une dernière balle et emporte avec lui le joueur de son choix.",
    power: 'À sa mort, il élimine instantanément un autre joueur.',
    goal: 'Éliminer tous les Loups-Garous.',
    wakeUp: 'Seulement à sa mort',
    tips: [
      'Votre menace dissuade les loups : faites-vous discret.',
      'Avant de tirer, rappelez-vous qui a voté contre vous.',
      'Un tir réfléchi peut retourner la fin de partie.',
    ],
  },
  {
    slug: 'cupidon',
    name: 'Cupidon',
    team: 'village',
    image: `${IMG}/cupidon.jpeg`,
    color: '#EC407A',
    icon: '🏹',
    tagline: 'Une flèche, deux cœurs, un destin.',
    description:
      'Lors de la toute première nuit, Cupidon décoche ses flèches pour unir deux joueurs : les Amoureux. Il peut choisir n’importe qui, y compris lui-même. Ensuite, il redevient un simple villageois.',
    power: 'Première nuit uniquement : il désigne deux joueurs qui deviennent Amoureux.',
    goal: 'Éliminer tous les Loups-Garous.',
    wakeUp: 'Première nuit seulement',
    tips: [
      'Unir un loup et un villageois crée un camp à part !',
      'Vous pouvez vous désigner vous-même.',
      'Gardez un œil sur votre couple pendant les débats.',
    ],
  },
  {
    slug: 'petite-fille',
    name: 'Petite Fille',
    team: 'village',
    image: `${IMG}/petite-fille.jpeg`,
    color: '#FFD54F',
    icon: '👧',
    tagline: 'Elle entrouvre les yeux… à ses risques et périls.',
    description:
      'Pendant le tour des loups, la Petite Fille peut entrouvrir les yeux pour espionner la meute. Mais attention : si les loups la surprennent, elle risque de devenir leur prochaine victime.',
    power: 'Elle peut espionner les Loups-Garous pendant leur réveil.',
    goal: 'Éliminer tous les Loups-Garous.',
    wakeUp: 'Espionne pendant le tour des loups',
    tips: [
      'Soyez rapide et discrète, quelques secondes suffisent.',
      'Ne révélez pas trop vite ce que vous avez vu.',
      'Un indice partiel vaut mieux qu’une mort certaine.',
    ],
  },
  {
    slug: 'salvateur',
    name: 'Salvateur',
    team: 'village',
    image: `${IMG}/salvateur.jpeg`,
    color: '#29B6F6',
    icon: '🛡️',
    tagline: 'Sa lanterne veille sur ceux qu’il protège.',
    description:
      'Chaque nuit, le Salvateur choisit un joueur à protéger contre l’attaque des loups. Il peut se protéger lui-même, mais il ne peut jamais protéger la même personne deux nuits de suite.',
    power: 'Chaque nuit, il rend un joueur invulnérable aux loups.',
    goal: 'Éliminer tous les Loups-Garous.',
    wakeUp: 'Chaque nuit',
    tips: [
      'Protégez la Voyante si vous la devinez.',
      'Variez vos choix pour rester imprévisible.',
      'Sa protection ne bloque pas la potion de la Sorcière.',
    ],
  },
  {
    slug: 'ancien',
    name: 'Ancien',
    team: 'village',
    image: `${IMG}/ancien.jpeg`,
    color: '#A1887F',
    icon: '👴',
    tagline: 'La sagesse a la peau dure.',
    description:
      "L'Ancien a survécu à bien des hivers : il résiste à la première attaque des Loups-Garous. En revanche, si le village a la mauvaise idée de l’éliminer, tous les villageois dotés d’un pouvoir le perdent définitivement.",
    power:
      'Survit à la première attaque des loups. Sa mort par le vote prive le village de ses pouvoirs.',
    goal: 'Éliminer tous les Loups-Garous.',
    wakeUp: 'Jamais',
    tips: [
      'Faites savoir au village qu’il ne faut pas vous voter.',
      'Survivre à une attaque vous rend crédible.',
      'Votre parole d’expérience pèse dans les débats.',
    ],
  },
  {
    slug: 'ours',
    name: "Montreur d'Ours",
    team: 'village',
    image: `${IMG}/ours.jpeg`,
    color: '#795548',
    icon: '🐻',
    tagline: 'Son ours grogne quand le danger est proche.',
    description:
      'Chaque matin, si l’un des deux voisins directs du Montreur d’Ours est un Loup-Garou, l’ours grogne et le meneur l’annonce à tout le village. Une information précieuse, révélée à tous.',
    power: 'Chaque matin, l’ours grogne si un loup est assis juste à côté de son maître.',
    goal: 'Éliminer tous les Loups-Garous.',
    wakeUp: 'Jamais (effet automatique le matin)',
    tips: [
      'Les voisins changent quand des joueurs meurent.',
      'Un grognement réduit les suspects à deux personnes.',
      'Le silence de l’ours est aussi une information.',
    ],
  },
  {
    slug: 'loup-garou-blanc',
    name: 'Loup-Garou Blanc',
    team: 'solitaire',
    image: `${IMG}/loup-garou-blanc.jpeg`,
    color: '#ECEFF1',
    icon: '❄️',
    tagline: 'Il chasse avec la meute… puis chasse la meute.',
    description:
      'Le Loup-Garou Blanc se réveille avec les autres loups et participe à leurs attaques. Mais une nuit sur deux, il se réveille seul et peut éliminer un loup. Son objectif : être le dernier survivant de toute la partie.',
    power: 'Une nuit sur deux, il peut dévorer un autre Loup-Garou.',
    goal: 'Être le seul et unique survivant.',
    wakeUp: 'Chaque nuit + une nuit sur deux seul',
    tips: [
      'Laissez les loups affaiblir le village avant de les trahir.',
      'Les loups le croient allié : profitez-en.',
      'Gardez le bon timing pour éliminer la meute.',
    ],
  },
  {
    slug: 'amoureux',
    name: 'Les Amoureux',
    team: 'amoureux',
    image: `${IMG}/amoureux.jpeg`,
    color: '#F48FB1',
    icon: '💞',
    tagline: 'Unis pour la vie… et pour la mort.',
    description:
      'Les deux joueurs désignés par Cupidon découvrent leur amour lors de la première nuit. Si l’un meurt, l’autre meurt aussitôt de chagrin. Si les Amoureux sont d’un même camp, ils gagnent avec lui ; s’ils sont d’un loup et d’un villageois, ils forment un camp à part et doivent survivre seuls.',
    power: 'Ils se connaissent et sont liés : la mort de l’un entraîne celle de l’autre.',
    goal: 'Survivre ensemble jusqu’à la fin.',
    wakeUp: 'Première nuit (pour se reconnaître)',
    tips: [
      'Ne votez jamais contre votre moitié !',
      'Protégez-vous discrètement l’un l’autre.',
      'Un couple mixte doit trahir tout le monde.',
    ],
  },
];

export function getRoleBySlug(slug) {
  return ROLES.find((role) => role.slug === slug);
}
