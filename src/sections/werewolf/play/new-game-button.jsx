import { useState } from 'react';
import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';

import { useIsDark, glassStyle } from '../components/use-is-dark';

// ----------------------------------------------------------------------

const OPTIONS = [
  {
    mode: 'redeal',
    icon: '🔀',
    title: 'Mêmes joueurs, mêmes rôles',
    text: 'Les cartes sont mélangées et redistribuées.',
  },
  {
    mode: 'edit',
    icon: '✏️',
    title: 'Modifier la partie',
    text: 'Retour au récapitulatif pour changer joueurs ou rôles.',
  },
  {
    mode: 'reset',
    icon: '✨',
    title: 'Tout recommencer',
    text: 'Nouvelle configuration depuis le début.',
  },
];

/**
 * Bouton « Nouvelle partie » avec confirmation.
 * variant : 'icon' (petit bouton rond) | 'button' (bouton avec texte) | 'main' (gros bouton doré)
 */
export function NewGameButton({ onNewGame, variant = 'button', inProgress = true, sx }) {
  const isDark = useIsDark();
  const [open, setOpen] = useState(false);

  const choose = (mode) => {
    setOpen(false);
    onNewGame(mode);
    window.scrollTo({ top: 0 });
  };

  let trigger;
  if (variant === 'icon') {
    trigger = (
      <IconButton
        aria-label="Nouvelle partie"
        onClick={() => setOpen(true)}
        sx={{ ...glassStyle(isDark), width: 40, height: 40, color: 'text.primary', ...sx }}
      >
        <ReplayRoundedIcon fontSize="small" />
      </IconButton>
    );
  } else if (variant === 'main') {
    trigger = (
      <Button
        fullWidth
        size="large"
        variant="contained"
        startIcon={<ReplayRoundedIcon />}
        onClick={() => setOpen(true)}
        sx={{
          borderRadius: 3,
          fontWeight: 900,
          fontSize: 16,
          color: '#1A1208',
          background: 'linear-gradient(145deg, #F3D79A 0%, #E8B85C 55%, #B9862E 100%)',
          boxShadow: '0 8px 24px -8px rgba(232,184,92,0.9)',
          ...sx,
        }}
      >
        Nouvelle partie
      </Button>
    );
  } else {
    trigger = (
      <Button
        size="small"
        startIcon={<ReplayRoundedIcon />}
        onClick={() => setOpen(true)}
        sx={{
          ...glassStyle(isDark),
          borderRadius: 5,
          px: 1.5,
          fontWeight: 800,
          color: 'text.primary',
          ...sx,
        }}
      >
        Nouvelle partie
      </Button>
    );
  }

  return (
    <>
      {trigger}

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="xs"
        slotProps={{
          paper: {
            sx: {
              borderRadius: 4,
              bgcolor: isDark ? '#0E1422' : '#FBF6EC',
              backgroundImage: 'none',
              p: 2.5,
            },
          },
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 900 }}>
          🔁 Nouvelle partie
        </Typography>
        {inProgress && (
          <Typography variant="body2" sx={{ mt: 0.5, color: 'warning.main', fontWeight: 700 }}>
            ⚠️ La partie en cours sera perdue.
          </Typography>
        )}

        <Stack spacing={1.25} sx={{ mt: 2 }}>
          {OPTIONS.map((opt, i) => (
            <Stack
              key={opt.mode}
              component={m.button}
              type="button"
              onClick={() => choose(opt.mode)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileTap={{ scale: 0.97 }}
              direction="row"
              spacing={1.5}
              alignItems="center"
              sx={{
                ...glassStyle(isDark),
                p: 1.5,
                borderRadius: 3,
                font: 'inherit',
                color: 'text.primary',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'border-color 0.2s ease',
                '&:hover': { borderColor: 'primary.main' },
              }}
            >
              <Box sx={{ fontSize: 26 }}>{opt.icon}</Box>
              <Box>
                <Typography sx={{ fontWeight: 800 }}>{opt.title}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {opt.text}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>

        <Button color="inherit" onClick={() => setOpen(false)} sx={{ mt: 2, borderRadius: 3 }}>
          Annuler
        </Button>
      </Dialog>
    </>
  );
}
