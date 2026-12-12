import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

import { TEAMS } from 'src/data/roles';

import { useIsDark, glassStyle } from './use-is-dark';

// ----------------------------------------------------------------------

/** Fiche « Que fait ce rôle ? » qui monte depuis le bas de l'écran. */
export function RoleInfoSheet({ role, open, onClose }) {
  const isDark = useIsDark();
  if (!role) return null;

  const team = TEAMS[role.team];
  const glass = glassStyle(isDark);

  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      sx={{ zIndex: 1400 }}
      slotProps={{
        paper: {
          sx: {
            maxHeight: '90dvh',
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            bgcolor: isDark ? '#0E1422' : '#FBF6EC',
            backgroundImage: 'none',
            pb: 'calc(env(safe-area-inset-bottom) + 20px)',
          },
        },
      }}
    >
      <Box
        sx={{ width: 44, height: 5, borderRadius: 3, bgcolor: 'divider', mx: 'auto', mt: 1.25 }}
      />

      <Box sx={{ px: 2.5, pt: 2, overflowY: 'auto', maxWidth: 640, mx: 'auto', width: 1 }}>
        <Stack direction="row" spacing={2} alignItems="flex-start">
          <Box
            component={m.img}
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14 }}
            src={role.image}
            alt={role.name}
            sx={{
              width: 96,
              height: 128,
              flexShrink: 0,
              borderRadius: 2,
              objectFit: 'cover',
              border: `2px solid ${role.color}`,
              boxShadow: `0 0 30px -6px ${role.color}`,
            }}
          />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h4" sx={{ fontWeight: 900, lineHeight: 1.15 }}>
              {role.icon} {role.name}
            </Typography>
            <Box
              sx={{
                display: 'inline-block',
                mt: 1,
                px: 1.25,
                py: 0.25,
                borderRadius: 5,
                fontSize: 12,
                fontWeight: 800,
                textTransform: 'uppercase',
                color: isDark ? team.color : 'text.primary',
                bgcolor: `${team.color}22`,
                border: `1px solid ${team.color}66`,
              }}
            >
              {team.icon} {team.label}
            </Box>
            <Typography sx={{ mt: 1, fontStyle: 'italic', color: 'text.secondary' }}>
              « {role.tagline} »
            </Typography>
          </Box>
          <IconButton aria-label="Fermer" onClick={onClose} sx={{ mt: -0.5, mr: -1 }}>
            <CloseRoundedIcon />
          </IconButton>
        </Stack>

        <Stack spacing={1.5} sx={{ mt: 2.5 }}>
          <InfoBlock glass={glass} title="📜 Description" color={role.color}>
            {role.description}
          </InfoBlock>
          <InfoBlock glass={glass} title="✨ Pouvoir" color={role.color}>
            {role.power}
          </InfoBlock>
          <Stack direction="row" spacing={1.5}>
            <InfoBlock glass={glass} title="🌙 Réveil" color={role.color} sx={{ flex: 1 }}>
              {role.wakeUp}
            </InfoBlock>
            <InfoBlock glass={glass} title="🏆 Objectif" color={role.color} sx={{ flex: 1 }}>
              {role.goal}
            </InfoBlock>
          </Stack>
          <InfoBlock glass={glass} title="💡 Conseils" color={role.color}>
            <Stack component="ul" spacing={0.5} sx={{ m: 0, pl: 2.5 }}>
              {role.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </Stack>
          </InfoBlock>
        </Stack>
      </Box>
    </Drawer>
  );
}

function InfoBlock({ glass, title, color, children, sx }) {
  return (
    <Box sx={{ ...glass, borderRadius: 3, p: 1.75, borderLeft: `3px solid ${color}`, ...sx }}>
      <Typography variant="subtitle2" sx={{ fontWeight: 900, mb: 0.5 }}>
        {title}
      </Typography>
      <Typography component="div" variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
        {children}
      </Typography>
    </Box>
  );
}
