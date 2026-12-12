import { m, AnimatePresence } from 'framer-motion';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Slider from '@mui/material/Slider';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded';

import { MIN_PLAYERS, MAX_PLAYERS, suggestedWolves } from 'src/data/game';

import { useIsDark, glassStyle } from '../components/use-is-dark';

// ----------------------------------------------------------------------

const QUICK_PICKS = [6, 8, 10, 12, 15, 18];

// ----------------------------------------------------------------------

export function StepPlayerCount({ value, onChange }) {
  const isDark = useIsDark();

  const set = (n) => onChange(Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, n)));

  const roundButton = {
    width: 64,
    height: 64,
    color: 'primary.contrastText',
    background: 'linear-gradient(145deg, #F3D79A 0%, #E8B85C 55%, #B9862E 100%)',
    boxShadow: '0 8px 24px -8px rgba(232,184,92,0.8)',
    '&:hover': { filter: 'brightness(1.08)' },
    '&.Mui-disabled': { opacity: 0.35, color: 'primary.contrastText' },
  };

  return (
    <Stack alignItems="center" spacing={3}>
      <Typography sx={{ color: 'text.secondary', textAlign: 'center' }}>
        Combien de joueurs autour de la table ?
      </Typography>

      <Box
        sx={{
          ...glassStyle(isDark),
          width: 1,
          maxWidth: 420,
          borderRadius: 4,
          p: { xs: 3, sm: 4 },
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <IconButton
            aria-label="Retirer un joueur"
            onClick={() => set(value - 1)}
            disabled={value <= MIN_PLAYERS}
            sx={roundButton}
          >
            <RemoveRoundedIcon fontSize="large" />
          </IconButton>

          <Box
            sx={{
              position: 'relative',
              height: 110,
              minWidth: 110,
              overflow: 'hidden',
              textAlign: 'center',
            }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <Typography
                key={value}
                component={m.div}
                initial={{ y: 60, opacity: 0, scale: 0.6 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: -60, opacity: 0, scale: 0.6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                sx={{
                  fontFamily: (theme) => theme.typography.fontSecondaryFamily,
                  fontWeight: 900,
                  fontSize: 92,
                  lineHeight: '110px',
                  color: isDark ? 'primary.light' : 'primary.dark',
                }}
              >
                {value}
              </Typography>
            </AnimatePresence>
          </Box>

          <IconButton
            aria-label="Ajouter un joueur"
            onClick={() => set(value + 1)}
            disabled={value >= MAX_PLAYERS}
            sx={roundButton}
          >
            <AddRoundedIcon fontSize="large" />
          </IconButton>
        </Stack>

        <Typography sx={{ textAlign: 'center', fontWeight: 700, mt: -0.5 }}>joueurs</Typography>

        <Slider
          value={value}
          min={MIN_PLAYERS}
          max={MAX_PLAYERS}
          step={1}
          onChange={(_, v) => set(v)}
          aria-label="Nombre de joueurs"
          sx={{ mt: 3 }}
        />

        <Stack direction="row" justifyContent="space-between" sx={{ mt: -1 }}>
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
            {MIN_PLAYERS}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
            {MAX_PLAYERS}
          </Typography>
        </Stack>
      </Box>

      <Stack direction="row" flexWrap="wrap" justifyContent="center" gap={1}>
        {QUICK_PICKS.map((n) => (
          <Chip
            key={n}
            label={n}
            onClick={() => set(n)}
            color={n === value ? 'primary' : 'default'}
            variant={n === value ? 'filled' : 'outlined'}
            sx={{ minWidth: 52, fontWeight: 800 }}
          />
        ))}
      </Stack>

      <Box
        component={m.div}
        key={suggestedWolves(value)}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        sx={{
          px: 2,
          py: 1,
          borderRadius: 3,
          fontSize: 14,
          color: 'text.secondary',
          bgcolor: isDark ? 'rgba(229,57,53,0.12)' : 'rgba(229,57,53,0.08)',
          border: '1px solid rgba(229,57,53,0.3)',
        }}
      >
        🐺 Recommandé : <b>{suggestedWolves(value)}</b> loup{suggestedWolves(value) > 1 ? 's' : ''}
        -garou
        {suggestedWolves(value) > 1 ? 's' : ''}
      </Box>
    </Stack>
  );
}
