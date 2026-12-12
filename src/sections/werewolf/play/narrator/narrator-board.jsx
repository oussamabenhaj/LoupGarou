import { useState } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Stack from '@mui/material/Stack';
import Drawer from '@mui/material/Drawer';
import Typography from '@mui/material/Typography';

import { getRoleBySlug } from 'src/data/roles';
import { hasRole, withIndex, isWolfRole } from 'src/data/narrator';

import { PlayerLine } from './shared';
import { RoleInfoSheet } from '../../components/role-info-sheet';
import { useIsDark, glassStyle } from '../../components/use-is-dark';

// ----------------------------------------------------------------------

export function NarratorBoard({ open, onClose, game }) {
  const isDark = useIsDark();
  const [tab, setTab] = useState('players');

  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            maxHeight: '88dvh',
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            bgcolor: isDark ? '#0E1422' : '#FBF6EC',
            backgroundImage: 'none',
            pb: 'calc(env(safe-area-inset-bottom) + 16px)',
          },
        },
      }}
    >
      <Box
        sx={{ width: 44, height: 5, borderRadius: 3, bgcolor: 'divider', mx: 'auto', mt: 1.25 }}
      />
      <Box sx={{ px: 2, pt: 1.5 }}>
        <Typography variant="h5" sx={{ fontWeight: 900 }}>
          📋 Tableau du meneur
        </Typography>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="fullWidth" sx={{ mt: 1 }}>
          <Tab value="players" label="Joueurs" />
          <Tab value="log" label="Journal" />
        </Tabs>
      </Box>

      <Box sx={{ px: 2, pt: 2, overflowY: 'auto' }}>
        {tab === 'players' ? <PlayersBoard game={game} /> : <JournalList game={game} />}
      </Box>
    </Drawer>
  );
}

// ----------------------------------------------------------------------

function PlayersBoard({ game }) {
  const isDark = useIsDark();
  const [infoRole, setInfoRole] = useState(null);
  const players = withIndex(game);
  const alive = players.filter((p) => p.alive);
  const wolves = alive.filter((p) => isWolfRole(p.role)).length;
  const a = game.actions ?? {};

  const stats = [
    { label: 'Vivants', value: `${alive.length}/${players.length}`, color: '#66BB6A' },
    { label: 'Loups', value: wolves, color: '#E53935' },
    { label: 'Autres', value: alive.length - wolves, color: '#4FC3F7' },
  ];

  const badges = (p) => {
    const list = [];
    if (game.lovers?.includes(p.index)) list.push('❤️');
    if (game.phase === 'night' && a.protect === p.index) list.push('🛡️');
    if (game.phase === 'night' && a.wolfVictim === p.index) list.push('🎯');
    if (game.phase === 'night' && a.witchKill === p.index) list.push('☠️');
    if (p.role === 'ancien' && game.ancienHit) list.push('🩹');
    if (!p.alive) list.push('🪦');
    return list.join(' ');
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={1}>
        {stats.map((s) => (
          <Box
            key={s.label}
            sx={{ ...glassStyle(isDark), flex: 1, borderRadius: 2.5, p: 1.25, textAlign: 'center' }}
          >
            <Typography sx={{ fontWeight: 900, fontSize: 22, color: s.color }}>
              {s.value}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {s.label}
            </Typography>
          </Box>
        ))}
      </Stack>

      <Stack direction="row" flexWrap="wrap" gap={1}>
        {hasRole(game, 'sorciere') && (
          <>
            <StatusPill ok={game.potions.life} label="🧪 Potion de vie" />
            <StatusPill ok={game.potions.death} label="☠️ Potion de mort" />
          </>
        )}
        {game.lastProtected != null && (
          <StatusPill ok label={`🛡️ Dernier protégé : ${game.players[game.lastProtected].name}`} />
        )}
        {game.powersLost && <StatusPill ok={false} label="👴 Pouvoirs perdus" />}
      </Stack>

      <Stack spacing={1}>
        {players.map((p) => (
          <Box
            key={p.index}
            onClick={() => setInfoRole(getRoleBySlug(p.role))}
            sx={{
              ...glassStyle(isDark),
              borderRadius: 2.5,
              p: 1,
              cursor: 'pointer',
              opacity: p.alive ? 1 : 0.5,
              '&:active': { transform: 'scale(0.98)' },
            }}
          >
            <PlayerLine player={p} right={<Box sx={{ fontSize: 18 }}>{badges(p)}</Box>} />
          </Box>
        ))}
      </Stack>

      <Typography variant="caption" sx={{ color: 'text.disabled', textAlign: 'center' }}>
        ❤️ amoureux · 🛡️ protégé · 🎯 cible des loups · ☠️ poison · 🩹 Ancien blessé · 🪦 mort
        <br />
        Touchez un joueur pour revoir la description de son rôle
      </Typography>

      <RoleInfoSheet role={infoRole} open={!!infoRole} onClose={() => setInfoRole(null)} />
    </Stack>
  );
}

function StatusPill({ ok, label }) {
  return (
    <Box
      sx={{
        px: 1.25,
        py: 0.5,
        borderRadius: 5,
        fontSize: 12,
        fontWeight: 700,
        border: '1px solid',
        borderColor: ok ? 'rgba(102,187,106,0.5)' : 'divider',
        color: ok ? 'text.primary' : 'text.disabled',
        textDecoration: ok ? 'none' : 'line-through',
      }}
    >
      {label}
    </Box>
  );
}

// ----------------------------------------------------------------------

export function JournalList({ game }) {
  const isDark = useIsDark();
  const log = game.log ?? [];

  if (!log.length) {
    return (
      <Typography sx={{ color: 'text.secondary', textAlign: 'center', py: 4 }}>
        Le journal est vide pour l’instant.
      </Typography>
    );
  }

  return (
    <Stack spacing={1.5}>
      {log.map((entry) => (
        <Box key={entry.id} sx={{ ...glassStyle(isDark), borderRadius: 3, p: 1.75 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 900, mb: 0.75 }}>
            {entry.icon} {entry.label}
          </Typography>
          <Stack spacing={0.5}>
            {entry.lines.map((line, i) => (
              <Typography key={i} variant="body2" sx={{ color: 'text.secondary' }}>
                {line}
              </Typography>
            ))}
          </Stack>
        </Box>
      ))}
    </Stack>
  );
}
