import { useMemo } from 'react';
import { keyframes } from '@emotion/react';

import Box from '@mui/material/Box';

import { useIsDark } from './components/use-is-dark';

// ----------------------------------------------------------------------

const twinkle = keyframes`
  0%, 100% { opacity: 0.15; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.2); }
`;

const drift = keyframes`
  0% { transform: translateX(-30%); }
  100% { transform: translateX(30%); }
`;

const moonGlow = keyframes`
  0%, 100% { box-shadow: 0 0 60px 20px rgba(255, 236, 190, 0.25), 0 0 140px 60px rgba(232, 184, 92, 0.12); }
  50% { box-shadow: 0 0 80px 30px rgba(255, 236, 190, 0.35), 0 0 180px 80px rgba(232, 184, 92, 0.18); }
`;

const sunGlow = keyframes`
  0%, 100% { box-shadow: 0 0 60px 30px rgba(255, 190, 90, 0.35), 0 0 160px 80px rgba(255, 170, 80, 0.15); }
  50% { box-shadow: 0 0 90px 40px rgba(255, 190, 90, 0.45), 0 0 200px 100px rgba(255, 170, 80, 0.2); }
`;

// ----------------------------------------------------------------------

/**
 * Fond animé : nuit étoilée (sombre) ou aube (clair).
 * `forceDark` garde le fond de nuit quel que soit le mode (splash).
 */
export function NightBackground({ tint = '#E8B85C', forceDark = false }) {
  const isDarkMode = useIsDark();
  const isDark = forceDark || isDarkMode;

  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        top: Math.random() * 70,
        left: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 4,
        duration: Math.random() * 3 + 2,
      })),
    []
  );

  return (
    <Box
      aria-hidden
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        background: isDark
          ? `radial-gradient(ellipse at 50% -10%, ${tint}22 0%, transparent 55%),
             radial-gradient(ellipse at 100% 100%, #3a0d1844 0%, transparent 50%),
             linear-gradient(180deg, #0B1224 0%, #070A12 60%, #050608 100%)`
          : `radial-gradient(ellipse at 50% -10%, ${tint}33 0%, transparent 55%),
             radial-gradient(ellipse at 0% 100%, #f3c9a855 0%, transparent 50%),
             linear-gradient(180deg, #FBE7C6 0%, #F6EFE2 45%, #EFE6D6 100%)`,
        transition: 'background 0.6s ease',
      }}
    >
      {/* Lune ou soleil */}
      <Box
        sx={{
          position: 'absolute',
          top: { xs: 40, md: 60 },
          right: { xs: -30, md: 80 },
          width: { xs: 110, md: 160 },
          height: { xs: 110, md: 160 },
          borderRadius: '50%',
          background: isDark
            ? 'radial-gradient(circle at 35% 35%, #FFF8E7 0%, #F3E2B8 45%, #CDB88A 100%)'
            : 'radial-gradient(circle at 40% 40%, #FFF6DA 0%, #FFD27A 55%, #F5A94A 100%)',
          opacity: isDark ? 0.55 : 0.6,
          animation: `${isDark ? moonGlow : sunGlow} 6s ease-in-out infinite`,
        }}
      />

      {/* Étoiles (nuit seulement) */}
      {isDark &&
        stars.map((s) => (
          <Box
            key={s.id}
            sx={{
              position: 'absolute',
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: s.size,
              height: s.size,
              borderRadius: '50%',
              bgcolor: '#fff',
              animation: `${twinkle} ${s.duration}s ease-in-out ${s.delay}s infinite`,
            }}
          />
        ))}

      {/* Brume */}
      {[0, 1].map((i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            bottom: i === 0 ? -40 : 80,
            left: '-50%',
            width: '200%',
            height: 260,
            opacity: i === 0 ? 0.35 : 0.18,
            filter: 'blur(30px)',
            background: isDark
              ? 'radial-gradient(ellipse at center, rgba(180,190,220,0.5) 0%, rgba(180,190,220,0) 60%)'
              : 'radial-gradient(ellipse at center, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 60%)',
            animation: `${drift} ${i === 0 ? 28 : 40}s ease-in-out infinite alternate`,
          }}
        />
      ))}
    </Box>
  );
}
