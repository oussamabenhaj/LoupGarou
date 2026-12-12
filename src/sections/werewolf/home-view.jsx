import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { ROLES, TEAMS } from 'src/data/roles';

import { RoleCard } from './role-card';
import { PageTitle } from './components/page-title';
import { useIsDark } from './components/use-is-dark';

// ----------------------------------------------------------------------

const FILTERS = [{ value: 'all', label: 'Tous', icon: '✨' }].concat(
  Object.entries(TEAMS).map(([value, team]) => ({ value, label: team.label, icon: team.icon }))
);

// ----------------------------------------------------------------------

export function HomeView() {
  const isDark = useIsDark();
  const [filter, setFilter] = useState('all');

  const roles = filter === 'all' ? ROLES : ROLES.filter((role) => role.team === filter);

  return (
    <Container maxWidth="lg" sx={{ pt: 1 }}>
      <PageTitle
        title="Les Rôles"
        subtitle="Découvrez chaque personnage du village. Touchez une carte pour révéler ses secrets."
      />

      {/* Filtres */}
      <Stack
        component={m.div}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        direction="row"
        spacing={1}
        sx={{
          mb: 3,
          mx: -2,
          px: 2,
          pb: 1,
          overflowX: 'auto',
          justifyContent: { md: 'center' },
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        {FILTERS.map((item) => {
          const selected = filter === item.value;
          return (
            <Chip
              key={item.value}
              label={`${item.icon}  ${item.label}`}
              onClick={() => setFilter(item.value)}
              variant="outlined"
              sx={{
                flexShrink: 0,
                fontWeight: 700,
                borderRadius: 5,
                px: 0.5,
                transition: 'all 0.25s ease',
                color: selected ? '#1A1208' : isDark ? '#F4F6F8' : '#3B2A10',
                bgcolor: selected
                  ? 'primary.main'
                  : isDark
                    ? 'rgba(255,255,255,0.10)'
                    : 'rgba(255,253,248,0.8)',
                borderColor: selected
                  ? 'primary.main'
                  : isDark
                    ? 'rgba(255,255,255,0.22)'
                    : 'rgba(110,74,18,0.25)',
                backdropFilter: 'blur(8px)',
                boxShadow: selected ? '0 0 20px rgba(232,184,92,0.45)' : 'none',
                '&&:hover': {
                  bgcolor: selected
                    ? 'primary.light'
                    : isDark
                      ? 'rgba(255,255,255,0.18)'
                      : 'rgba(185,134,46,0.12)',
                },
              }}
            />
          );
        })}
      </Stack>

      <Typography variant="caption" sx={{ display: 'block', mb: 2, color: 'text.disabled' }}>
        {roles.length} rôle{roles.length > 1 ? 's' : ''}
      </Typography>

      {/* Grille */}
      <Box
        sx={{
          display: 'grid',
          gap: { xs: 1.5, sm: 2.5 },
          gridTemplateColumns: {
            xs: 'repeat(2, 1fr)',
            sm: 'repeat(3, 1fr)',
            md: 'repeat(4, 1fr)',
          },
        }}
      >
        <AnimatePresence mode="popLayout">
          {roles.map((role, index) => (
            <RoleCard key={role.slug} role={role} index={index} />
          ))}
        </AnimatePresence>
      </Box>
    </Container>
  );
}
