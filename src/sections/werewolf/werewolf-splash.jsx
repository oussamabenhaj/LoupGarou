import { m } from 'framer-motion';
import { keyframes } from '@emotion/react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { NightBackground } from './night-background';

// ----------------------------------------------------------------------

const pulse = keyframes`
  0%, 100% { filter: drop-shadow(0 0 18px rgba(232,184,92,0.35)); }
  50% { filter: drop-shadow(0 0 42px rgba(232,184,92,0.7)); }
`;

const ring = keyframes`
  0% { transform: scale(0.6); opacity: 0.7; }
  100% { transform: scale(1.8); opacity: 0; }
`;

const SUBTITLE = 'La nuit tombe sur le village…';

// ----------------------------------------------------------------------

export function WerewolfSplash({ duration = 3.2, onSkip }) {
  return (
    <Box
      component={m.div}
      onClick={onSkip}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(8px)' }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#070A12',
        cursor: 'pointer',
        px: 3,
      }}
    >
      <NightBackground forceDark />

      <Box sx={{ position: 'relative', zIndex: 1, display: 'grid', placeItems: 'center' }}>
        {/* Ondes autour du logo */}
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              width: { xs: 220, sm: 300 },
              height: { xs: 220, sm: 300 },
              borderRadius: '50%',
              border: '2px solid rgba(232,184,92,0.5)',
              animation: `${ring} 2.4s ease-out ${i * 0.8}s infinite`,
            }}
          />
        ))}

        <Box
          component={m.img}
          src="/logo/logo1.jpeg"
          alt="Loup-Garou"
          initial={{ scale: 0.3, opacity: 0, rotate: -12 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 90, damping: 12, delay: 0.2 }}
          sx={{
            position: 'relative',
            width: { xs: 240, sm: 320 },
            height: { xs: 240, sm: 320 },
            objectFit: 'cover',
            borderRadius: '50%',
            border: '3px solid rgba(232,184,92,0.6)',
            animation: `${pulse} 2.5s ease-in-out infinite`,
          }}
        />
      </Box>

      <Typography
        component={m.p}
        variant="h6"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.04, delayChildren: 0.9 } } }}
        sx={{
          position: 'relative',
          zIndex: 1,
          mt: 5,
          color: '#F3D79A',
          letterSpacing: 1,
          textAlign: 'center',
        }}
      >
        {SUBTITLE.split('').map((char, i) => (
          <m.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 8, filter: 'blur(4px)' },
              visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
            }}
          >
            {char}
          </m.span>
        ))}
      </Typography>

      {/* Barre de progression */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          mt: 4,
          width: 180,
          height: 3,
          borderRadius: 2,
          overflow: 'hidden',
          bgcolor: 'rgba(255,255,255,0.08)',
        }}
      >
        <Box
          component={m.div}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration, ease: 'easeInOut' }}
          sx={{
            height: 1,
            background: 'linear-gradient(90deg, #B9862E, #F3D79A, #D32F2F)',
          }}
        />
      </Box>

      <Typography
        component={m.p}
        variant="caption"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.6 }}
        sx={{ position: 'relative', zIndex: 1, mt: 2, color: 'rgba(255,255,255,0.7)' }}
      >
        Touchez pour passer
      </Typography>
    </Box>
  );
}
