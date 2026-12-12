import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded';

import { getRoleBySlug } from 'src/data/roles';
import { REQUIRED_ROLES, getComposition, SELECTABLE_ROLES } from 'src/data/game';

import { RoleInfoSheet } from '../components/role-info-sheet';
import { useIsDark, glassStyle } from '../components/use-is-dark';

// ----------------------------------------------------------------------

export function StepRoles({ setup, onChange }) {
  const isDark = useIsDark();
  const glass = glassStyle(isDark);
  const [infoRole, setInfoRole] = useState(null);

  const { playerCount, wolfCount, selectedRoles } = setup;
  const compo = getComposition(setup);

  const toggleRole = (slug) => {
    if (REQUIRED_ROLES.includes(slug)) return;
    if (selectedRoles.includes(slug)) {
      onChange({ selectedRoles: selectedRoles.filter((s) => s !== slug) });
    } else if (compo.freeSlots > 0) {
      onChange({ selectedRoles: [...selectedRoles, slug] });
    }
  };

  const setWolves = (n) => onChange({ wolfCount: Math.min(compo.maxWolves, Math.max(1, n)) });

  const segments = [
    { label: 'Loups', value: compo.wolves, color: '#E53935' },
    { label: 'Spéciaux', value: compo.specials.length, color: '#7E57C2' },
    { label: 'Villageois', value: compo.villagers, color: '#4FC3F7' },
  ];

  return (
    <Stack spacing={2.5}>
      {/* Résumé de la composition */}
      <Box sx={{ ...glass, borderRadius: 3, p: 2 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            Composition
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700 }}>
            {playerCount} cartes
          </Typography>
        </Stack>

        {/* Barre segmentée */}
        <Stack
          direction="row"
          sx={{ mt: 1.5, height: 10, borderRadius: 5, overflow: 'hidden', gap: '3px' }}
        >
          {segments.map((seg) =>
            seg.value > 0 ? (
              <Box
                key={seg.label}
                component={m.div}
                layout
                transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                sx={{ flex: seg.value, bgcolor: seg.color, boxShadow: `0 0 10px ${seg.color}88` }}
              />
            ) : null
          )}
        </Stack>

        <Stack direction="row" justifyContent="space-between" sx={{ mt: 1.5 }}>
          {segments.map((seg) => (
            <Stack key={seg.label} alignItems="center" sx={{ flex: 1 }}>
              <AnimatePresence mode="popLayout" initial={false}>
                <Typography
                  key={seg.value}
                  component={m.span}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  sx={{ fontWeight: 900, fontSize: 22, color: seg.color }}
                >
                  {seg.value}
                </Typography>
              </AnimatePresence>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {seg.label}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Box>

      {/* Nombre de loups */}
      <Stack
        direction="row"
        alignItems="center"
        spacing={2}
        sx={{ ...glass, borderRadius: 3, p: 1.5, borderColor: 'rgba(229,57,53,0.4)' }}
      >
        <Box
          component="img"
          src={getRoleBySlug('loup-garou').image}
          alt=""
          sx={{ width: 48, height: 64, borderRadius: 1.5, objectFit: 'cover' }}
        />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontWeight: 800 }}>Loups-Garous</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Combien de loups dans la meute ?
          </Typography>
        </Box>
        <Stack direction="row" alignItems="center" spacing={1}>
          <IconButton
            size="small"
            aria-label="Retirer un loup"
            onClick={() => setWolves(wolfCount - 1)}
            disabled={wolfCount <= 1}
            sx={{ border: '1px solid', borderColor: 'divider' }}
          >
            <RemoveRoundedIcon fontSize="small" />
          </IconButton>
          <Typography
            sx={{
              fontWeight: 900,
              fontSize: 22,
              minWidth: 24,
              textAlign: 'center',
              color: '#E53935',
            }}
          >
            {wolfCount}
          </Typography>
          <IconButton
            size="small"
            aria-label="Ajouter un loup"
            onClick={() => setWolves(wolfCount + 1)}
            disabled={wolfCount >= compo.maxWolves}
            sx={{ border: '1px solid', borderColor: 'divider' }}
          >
            <AddRoundedIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>

      <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
        Touchez les rôles à ajouter à la partie · ⓘ pour voir leur description
        {compo.freeSlots === 0 && (
          <Box
            component="span"
            sx={{ display: 'block', color: 'warning.main', fontWeight: 700, mt: 0.5 }}
          >
            Plus de place : retirez un rôle ou ajoutez des joueurs.
          </Box>
        )}
      </Typography>

      {/* Grille des rôles */}
      <Box
        sx={{
          display: 'grid',
          gap: 1.5,
          gridTemplateColumns: { xs: 'repeat(3, 1fr)', sm: 'repeat(4, 1fr)', md: 'repeat(6, 1fr)' },
        }}
      >
        {SELECTABLE_ROLES.map((role) => {
          const required = REQUIRED_ROLES.includes(role.slug);
          const selected = selectedRoles.includes(role.slug);
          const disabled = !selected && compo.freeSlots === 0;

          return (
            <Box key={role.slug} sx={{ position: 'relative' }}>
              <Box
                component={m.button}
                type="button"
                onClick={() => toggleRole(role.slug)}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: disabled ? 0.4 : 1, scale: selected ? 1 : 0.94 }}
                whileTap={required || disabled ? { x: [0, -4, 4, -2, 0] } : { scale: 0.88 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                aria-pressed={selected}
                sx={{
                  p: 0,
                  border: 'none',
                  font: 'inherit',
                  cursor: required ? 'default' : 'pointer',
                  position: 'relative',
                  borderRadius: 2,
                  overflow: 'hidden',
                  aspectRatio: '3 / 4',
                  bgcolor: 'transparent',
                  outline: '2px solid',
                  outlineColor: selected ? role.color : 'transparent',
                  outlineOffset: 2,
                  boxShadow: selected ? `0 0 18px -2px ${role.color}` : 'none',
                  transition: 'outline-color 0.2s ease, box-shadow 0.2s ease',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                <Box
                  component="img"
                  src={role.image}
                  alt={role.name}
                  loading="lazy"
                  sx={{
                    width: 1,
                    height: 1,
                    objectFit: 'cover',
                    filter: selected ? 'none' : 'grayscale(0.85) brightness(0.6)',
                    transition: 'filter 0.3s ease',
                  }}
                />

                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'flex-end',
                    p: 0.75,
                    background: 'linear-gradient(180deg, transparent 50%, rgba(7,10,18,0.95) 100%)',
                  }}
                >
                  <Typography
                    sx={{
                      color: 'common.white',
                      fontSize: { xs: 11, sm: 13 },
                      fontWeight: 800,
                      lineHeight: 1.15,
                      textAlign: 'left',
                    }}
                  >
                    {role.name}
                  </Typography>
                </Box>

                {/* Badge sélection */}
                <AnimatePresence>
                  {selected && (
                    <Box
                      component={m.div}
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0 }}
                      sx={{
                        position: 'absolute',
                        top: 6,
                        right: 6,
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        display: 'grid',
                        placeItems: 'center',
                        color: '#070A12',
                        bgcolor: required ? '#F3D79A' : role.color,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
                      }}
                    >
                      {required ? (
                        <LockRoundedIcon sx={{ fontSize: 14 }} />
                      ) : (
                        <CheckRoundedIcon sx={{ fontSize: 16 }} />
                      )}
                    </Box>
                  )}
                </AnimatePresence>
              </Box>

              {/* Bouton description */}
              <IconButton
                aria-label={`Que fait ${role.name} ?`}
                onClick={() => setInfoRole(role)}
                size="small"
                sx={{
                  position: 'absolute',
                  top: 4,
                  left: 4,
                  width: 26,
                  height: 26,
                  color: '#fff',
                  bgcolor: 'rgba(7,10,18,0.6)',
                  backdropFilter: 'blur(6px)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  '&:hover': { bgcolor: 'rgba(7,10,18,0.85)' },
                }}
              >
                <InfoOutlinedIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          );
        })}
      </Box>

      <AnimatePresence>
        {selectedRoles.includes('cupidon') && (
          <Box
            component={m.div}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            sx={{ overflow: 'hidden' }}
          >
            <Box
              sx={{
                px: 2,
                py: 1.25,
                borderRadius: 3,
                fontSize: 14,
                color: 'text.secondary',
                bgcolor: 'rgba(244,143,177,0.12)',
                border: '1px solid rgba(244,143,177,0.4)',
              }}
            >
              💘 Cupidon formera un couple d’<b>Amoureux</b> lors de la première nuit.
            </Box>
          </Box>
        )}
      </AnimatePresence>
      <RoleInfoSheet role={infoRole} open={!!infoRole} onClose={() => setInfoRole(null)} />
    </Stack>
  );
}
