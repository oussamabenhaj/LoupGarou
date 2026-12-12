import { m, AnimatePresence } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

import { withIndex } from 'src/data/narrator';
import { avatarColor } from 'src/data/storage';
import { getRoleBySlug } from 'src/data/roles';

import { useIsDark, glassStyle } from '../../components/use-is-dark';

// ----------------------------------------------------------------------

/** Texte que le meneur lit à voix haute. */
export function ScriptBox({ text, label = 'À lire à voix haute', sx }) {
  const isDark = useIsDark();
  if (!text) return null;

  return (
    <Box
      sx={{
        position: 'relative',
        borderRadius: 3,
        p: 2,
        pl: 2.5,
        bgcolor: isDark ? 'rgba(232,184,92,0.08)' : 'rgba(185,134,46,0.08)',
        border: '1px dashed',
        borderColor: isDark ? 'rgba(232,184,92,0.4)' : 'rgba(185,134,46,0.45)',
        ...sx,
      }}
    >
      <Typography
        variant="overline"
        sx={{ color: isDark ? 'primary.light' : 'primary.dark', lineHeight: 1.5 }}
      >
        🎙️ {label}
      </Typography>
      <Typography sx={{ fontStyle: 'italic', fontSize: { xs: 16, sm: 18 }, lineHeight: 1.5 }}>
        « {text} »
      </Typography>
    </Box>
  );
}

/** Message d'information / d'alerte. */
export function Notice({ children, color = '#FFAB00', icon = '⚠️', sx }) {
  return (
    <Stack
      direction="row"
      spacing={1.25}
      alignItems="flex-start"
      sx={{
        px: 2,
        py: 1.25,
        borderRadius: 3,
        fontSize: 14,
        bgcolor: `${color}1A`,
        border: `1px solid ${color}55`,
        ...sx,
      }}
    >
      <Box component="span" sx={{ fontSize: 18, lineHeight: 1.2 }}>
        {icon}
      </Box>
      <Box sx={{ color: 'text.primary', lineHeight: 1.5 }}>{children}</Box>
    </Stack>
  );
}

/** En-tête d'une étape : image du rôle, titre et (noms des joueurs). */
export function StepHeader({ roleSlug, icon, title, players = [] }) {
  const isDark = useIsDark();
  const role = roleSlug ? getRoleBySlug(roleSlug) : null;

  return (
    <Stack direction="row" spacing={2} alignItems="center">
      {role ? (
        <Box
          component="img"
          src={role.image}
          alt=""
          sx={{
            width: 72,
            height: 96,
            flexShrink: 0,
            borderRadius: 2,
            objectFit: 'cover',
            border: `2px solid ${role.color}`,
            boxShadow: `0 0 24px -4px ${role.color}`,
          }}
        />
      ) : (
        <Box
          sx={{
            width: 72,
            height: 72,
            flexShrink: 0,
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            fontSize: 40,
            bgcolor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(110,74,18,0.08)',
          }}
        >
          {icon}
        </Box>
      )}
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="h5" sx={{ fontWeight: 900, lineHeight: 1.2 }}>
          {title}
        </Typography>
        {players.length > 0 && (
          <Typography
            sx={{ mt: 0.5, color: isDark ? 'primary.light' : 'primary.dark', fontWeight: 700 }}
          >
            (
            {players.map((p, i) => (
              <Box
                key={p.index}
                component="span"
                sx={{
                  textDecoration: p.alive ? 'none' : 'line-through',
                  opacity: p.alive ? 1 : 0.6,
                }}
              >
                {p.name}
                {p.alive ? '' : ' ☠️'}
                {i < players.length - 1 ? ', ' : ''}
              </Box>
            ))}
            )
          </Typography>
        )}
      </Box>
    </Stack>
  );
}

// ----------------------------------------------------------------------

/**
 * Grille de joueurs vivants à sélectionner.
 * - value : tableau d'index sélectionnés
 * - max : nombre de sélections possibles
 * - disabledReason(p) : texte si le joueur ne peut pas être choisi
 */
export function PlayerPicker({
  game,
  value = [],
  onChange,
  max = 1,
  disabledReason = () => null,
  accent = '#E8B85C',
  badge = '✓',
  showRoles = true,
}) {
  const isDark = useIsDark();
  const glass = glassStyle(isDark);
  const players = withIndex(game).filter((p) => p.alive);

  const toggle = (index) => {
    if (value.includes(index)) onChange(value.filter((i) => i !== index));
    else if (max === 1) onChange([index]);
    else if (value.length < max) onChange([...value, index]);
    else onChange([...value.slice(1), index]);
  };

  return (
    <Box
      sx={{
        display: 'grid',
        gap: 1,
        gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' },
      }}
    >
      {players.map((p) => {
        const selected = value.includes(p.index);
        const reason = disabledReason(p);
        const role = getRoleBySlug(p.role);

        return (
          <Stack
            key={p.index}
            component={m.button}
            type="button"
            disabled={!!reason}
            onClick={() => !reason && toggle(p.index)}
            whileTap={reason ? undefined : { scale: 0.94 }}
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{
              ...glass,
              position: 'relative',
              p: 1,
              borderRadius: 2.5,
              font: 'inherit',
              color: 'text.primary',
              textAlign: 'left',
              cursor: reason ? 'not-allowed' : 'pointer',
              opacity: reason ? 0.4 : 1,
              border: '1px solid',
              borderColor: selected
                ? accent
                : isDark
                  ? 'rgba(255,255,255,0.08)'
                  : 'rgba(110,74,18,0.14)',
              bgcolor: selected ? `${accent}26` : glass.bgcolor,
              boxShadow: selected ? `0 0 16px -4px ${accent}` : glass.boxShadow,
              transition: 'all 0.2s ease',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                fontSize: 15,
                fontWeight: 800,
                color: '#fff',
                bgcolor: avatarColor(p.name),
              }}
            >
              {p.name[0]?.toUpperCase()}
            </Avatar>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography noWrap sx={{ fontWeight: 800, fontSize: 14 }}>
                {p.name}
              </Typography>
              <Typography noWrap sx={{ fontSize: 11, color: 'text.secondary' }}>
                {reason || (showRoles ? `${role.icon} ${role.name}` : '')}
              </Typography>
            </Box>

            <AnimatePresence>
              {selected && (
                <Box
                  component={m.div}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  sx={{
                    position: 'absolute',
                    top: -6,
                    right: -6,
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 13,
                    bgcolor: accent,
                    color: '#070A12',
                    fontWeight: 900,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
                  }}
                >
                  {badge}
                </Box>
              )}
            </AnimatePresence>
          </Stack>
        );
      })}
    </Box>
  );
}

/** Petite carte joueur (avatar + nom + rôle). */
export function PlayerLine({ player, right, sx }) {
  const role = getRoleBySlug(player.role);

  return (
    <Stack direction="row" alignItems="center" spacing={1.5} sx={sx}>
      <Box
        component="img"
        src={role.image}
        alt=""
        sx={{
          width: 40,
          height: 54,
          flexShrink: 0,
          borderRadius: 1,
          objectFit: 'cover',
          filter: player.alive ? 'none' : 'grayscale(1)',
          border: `1px solid ${role.color}88`,
        }}
      />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography noWrap sx={{ fontWeight: 800 }}>
          {player.name}
        </Typography>
        <Typography noWrap variant="caption" sx={{ color: 'text.secondary' }}>
          {role.icon} {role.name}
        </Typography>
      </Box>
      {right}
    </Stack>
  );
}
