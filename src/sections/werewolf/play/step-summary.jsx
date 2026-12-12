import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

import { avatarColor } from 'src/data/storage';
import { getComposition } from 'src/data/game';
import { getRoleBySlug } from 'src/data/roles';

import { useIsDark, glassStyle } from '../components/use-is-dark';

// ----------------------------------------------------------------------

export function StepSummary({ setup }) {
  const isDark = useIsDark();
  const glass = glassStyle(isDark);
  const compo = getComposition(setup);

  const cards = [
    { slug: 'loup-garou', count: compo.wolves },
    ...compo.specials.map((slug) => ({ slug, count: 1 })),
    { slug: 'villageois', count: compo.villagers },
  ].map((item) => ({ ...item, role: getRoleBySlug(item.slug) }));

  return (
    <Stack spacing={2.5}>
      {/* Joueurs */}
      <Box sx={{ ...glass, borderRadius: 3, p: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1.5 }}>
          👥 {setup.playerCount} joueurs
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gap: 1.5,
            gridTemplateColumns: { xs: 'repeat(4, 1fr)', sm: 'repeat(6, 1fr)' },
          }}
        >
          {setup.players.map((name, i) => (
            <Stack
              key={name}
              component={m.div}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: i * 0.04 }}
              alignItems="center"
              spacing={0.5}
              sx={{ minWidth: 0 }}
            >
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  fontWeight: 800,
                  color: '#fff',
                  bgcolor: avatarColor(name.trim()),
                }}
              >
                {name.trim()[0]?.toUpperCase()}
              </Avatar>
              <Typography variant="caption" noWrap sx={{ maxWidth: 1, fontWeight: 600 }}>
                {name.trim()}
              </Typography>
            </Stack>
          ))}
        </Box>
      </Box>

      {/* Cartes */}
      <Box sx={{ ...glass, borderRadius: 3, p: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1.5 }}>
          🃏 Cartes en jeu
        </Typography>
        <Stack spacing={1.25}>
          {cards.map(({ slug, count, role }, i) => (
            <Stack
              key={slug}
              component={m.div}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.06 }}
              direction="row"
              alignItems="center"
              spacing={1.5}
            >
              <Box
                component="img"
                src={role.image}
                alt=""
                sx={{
                  width: 40,
                  height: 54,
                  borderRadius: 1,
                  objectFit: 'cover',
                  boxShadow: `0 0 12px -2px ${role.color}`,
                }}
              />
              <Typography sx={{ flex: 1, fontWeight: 700 }}>{role.name}</Typography>
              <Box
                sx={{
                  px: 1.25,
                  py: 0.25,
                  borderRadius: 2,
                  fontWeight: 900,
                  color: '#070A12',
                  bgcolor: role.color,
                }}
              >
                × {count}
              </Box>
            </Stack>
          ))}
        </Stack>

        {setup.selectedRoles.includes('cupidon') && (
          <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
            💘 + un couple d’Amoureux désigné par Cupidon
          </Typography>
        )}
      </Box>
    </Stack>
  );
}
