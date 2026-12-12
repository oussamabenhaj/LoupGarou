import { m } from 'framer-motion';
import { Outlet } from 'react-router';
import { keyframes } from '@emotion/react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import StyleRoundedIcon from '@mui/icons-material/StyleRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';

import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { NightBackground } from './night-background';
import { ModeToggle } from './components/mode-toggle';
import { useIsDark, glassStyle } from './components/use-is-dark';

// ----------------------------------------------------------------------

export const NAV_HEIGHT = 72;

const playPulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(232,184,92,0.55), 0 10px 30px -6px rgba(232,184,92,0.7); }
  70% { box-shadow: 0 0 0 16px rgba(232,184,92,0), 0 10px 30px -6px rgba(232,184,92,0.7); }
  100% { box-shadow: 0 0 0 0 rgba(232,184,92,0), 0 10px 30px -6px rgba(232,184,92,0.7); }
`;

const NAV_ITEMS = [
  { href: '/', label: 'Rôles', icon: <StyleRoundedIcon /> },
  {
    href: '/jouer',
    label: 'Jouer',
    icon: <PlayArrowRoundedIcon sx={{ fontSize: 38 }} />,
    main: true,
  },
  { href: '/participants', label: 'Participants', icon: <GroupsRoundedIcon /> },
];

// ----------------------------------------------------------------------

export function WerewolfLayout() {
  const isDark = useIsDark();
  const pathname = usePathname();

  // Sur « Jouer », la barre du bas est remplacée par les boutons Retour / Suivant
  const hideNav = pathname.startsWith('/jouer');

  return (
    <Box sx={{ position: 'relative', minHeight: '100dvh', overflowX: 'hidden' }}>
      <NightBackground />

      {/* En-tête */}
      <Stack
        component="header"
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 20,
          px: { xs: 2, sm: 3 },
          pt: 'calc(env(safe-area-inset-top) + 10px)',
          pb: 1.25,
          background: isDark
            ? 'linear-gradient(180deg, rgba(7,10,18,0.9) 0%, rgba(7,10,18,0) 100%)'
            : 'linear-gradient(180deg, rgba(246,239,226,0.95) 0%, rgba(246,239,226,0) 100%)',
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          spacing={1.25}
          component={RouterLink}
          href="/"
          sx={{ textDecoration: 'none' }}
        >
          <Box
            component="img"
            src="/logo/logo1.jpeg"
            alt="Loup-Garou"
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid',
              borderColor: 'primary.main',
            }}
          />
          <Typography
            sx={{
              fontFamily: (theme) => theme.typography.fontSecondaryFamily,
              fontWeight: 900,
              fontSize: 18,
              color: isDark ? 'primary.light' : 'primary.darker',
            }}
          >
            Loup-Garou
          </Typography>
        </Stack>

        <ModeToggle />
      </Stack>

      {/* Contenu */}
      <Box
        component="main"
        sx={{
          position: 'relative',
          zIndex: 1,
          pb: `calc(env(safe-area-inset-bottom) + ${NAV_HEIGHT + 40}px)`,
        }}
      >
        <Outlet />
      </Box>

      {/* Barre de navigation du bas */}
      {!hideNav && (
        <Box
          component="nav"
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
            transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.2 }}
            direction="row"
            alignItems="center"
            sx={{
              ...glassStyle(isDark),
              bgcolor: isDark ? 'rgba(18, 24, 38, 0.82)' : 'rgba(255, 253, 248, 0.88)',
              pointerEvents: 'auto',
              width: 1,
              maxWidth: 440,
              height: NAV_HEIGHT,
              borderRadius: 5,
              px: 1,
            }}
          >
            {NAV_ITEMS.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

              if (item.main) {
                return (
                  <Box key={item.href} sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                    <Box
                      component={RouterLink}
                      href={item.href}
                      aria-label={item.label}
                      sx={{
                        mt: -4.5,
                        width: 72,
                        height: 72,
                        borderRadius: '50%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textDecoration: 'none',
                        color: '#1A1208',
                        background:
                          'linear-gradient(145deg, #F3D79A 0%, #E8B85C 50%, #B9862E 100%)',
                        border: '4px solid',
                        borderColor: 'background.default',
                        animation: active ? 'none' : `${playPulse} 2.2s infinite`,
                        transition: 'transform 0.2s ease',
                        boxShadow: active ? '0 0 30px rgba(232,184,92,0.8)' : undefined,
                        '&:active': { transform: 'scale(0.92)' },
                      }}
                    >
                      {item.icon}
                      <Typography
                        sx={{ fontSize: 10, fontWeight: 900, mt: -0.75, letterSpacing: 0.5 }}
                      >
                        JOUER
                      </Typography>
                    </Box>
                  </Box>
                );
              }

              return (
                <Box
                  key={item.href}
                  component={RouterLink}
                  href={item.href}
                  sx={{
                    flex: 1,
                    position: 'relative',
                    height: 56,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 0.25,
                    borderRadius: 4,
                    textDecoration: 'none',
                    color: active ? (isDark ? 'primary.light' : 'primary.dark') : 'text.secondary',
                    transition: 'color 0.2s ease',
                    WebkitTapHighlightColor: 'transparent',
                  }}
                >
                  {active && (
                    <Box
                      component={m.div}
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 4,
                        bgcolor: isDark ? 'rgba(232,184,92,0.12)' : 'rgba(185,134,46,0.12)',
                      }}
                    />
                  )}
                  <Box sx={{ position: 'relative', display: 'flex' }}>{item.icon}</Box>
                  <Typography sx={{ position: 'relative', fontSize: 11, fontWeight: 700 }}>
                    {item.label}
                  </Typography>
                </Box>
              );
            })}
          </Stack>
        </Box>
      )}
    </Box>
  );
}
