import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';

import { RouterLink } from 'src/routes/components';

import { useIsDark, glassStyle } from '../components/use-is-dark';

// ----------------------------------------------------------------------

export const goldButton = {
  borderRadius: 3,
  fontWeight: 900,
  fontSize: 16,
  color: '#1A1208',
  background: 'linear-gradient(145deg, #F3D79A 0%, #E8B85C 55%, #B9862E 100%)',
  boxShadow: '0 8px 24px -8px rgba(232,184,92,0.9)',
};

/** Barre fixe en bas de l'écran (remplace la navigation sur « Jouer »). */
export function ActionBar({ children }) {
  const isDark = useIsDark();

  return (
    <Box
      sx={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 30,
        display: 'flex',
        justifyContent: 'center',
        px: 2,
        pb: 'calc(env(safe-area-inset-bottom) + 12px)',
        pointerEvents: 'none',
      }}
    >
      <Stack
        component={m.div}
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 140, damping: 18 }}
        direction="row"
        alignItems="center"
        spacing={1}
        sx={{
          ...glassStyle(isDark),
          bgcolor: isDark ? 'rgba(18, 24, 38, 0.88)' : 'rgba(255, 253, 248, 0.92)',
          pointerEvents: 'auto',
          width: 1,
          maxWidth: 560,
          minHeight: 72,
          borderRadius: 5,
          p: 1,
        }}
      >
        {children}
      </Stack>
    </Box>
  );
}

export function HomeButton() {
  const isDark = useIsDark();

  return (
    <IconButton
      component={RouterLink}
      href="/"
      aria-label="Accueil"
      sx={{
        width: 52,
        height: 52,
        flexShrink: 0,
        color: isDark ? 'primary.light' : 'primary.dark',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <HomeRoundedIcon />
    </IconButton>
  );
}
