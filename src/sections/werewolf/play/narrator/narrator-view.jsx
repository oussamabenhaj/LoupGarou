import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';

import { WINNERS, withIndex, aliveCount } from 'src/data/narrator';

import { PlayerLine } from './shared';
import { DayScreen } from './day-screen';
import { DawnScreen } from './dawn-screen';
import { NightScreen } from './night-screen';
import { JournalList, NarratorBoard } from './narrator-board';
import { ActionBar, HomeButton, goldButton } from '../action-bar';
import { useIsDark, glassStyle } from '../../components/use-is-dark';

// ----------------------------------------------------------------------

const PHASES = {
  night: { label: 'Nuit', icon: '🌙', color: '#7E57C2' },
  dawn: { label: 'Aube', icon: '🌅', color: '#FF8F00' },
  day: { label: 'Jour', icon: '☀️', color: '#FFAB00' },
  over: { label: 'Fin', icon: '🏁', color: '#E8B85C' },
};

// ----------------------------------------------------------------------

export function NarratorView({ game, onChange, onNewGame }) {
  const isDark = useIsDark();
  const [boardOpen, setBoardOpen] = useState(false);
  const phase = PHASES[game.phase];

  return (
    <Container maxWidth="sm" sx={{ pt: 1 }}>
      {/* Barre du meneur */}
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2.5 }}>
        <Box
          component={m.div}
          key={`${game.phase}-${game.night}`}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          sx={{
            px: 1.75,
            py: 0.75,
            borderRadius: 5,
            fontWeight: 900,
            fontSize: 15,
            color: '#fff',
            bgcolor: phase.color,
            boxShadow: `0 0 20px -4px ${phase.color}`,
          }}
        >
          {phase.icon} {phase.label} {game.phase !== 'over' ? game.night : ''}
        </Box>
        <Typography variant="body2" sx={{ flex: 1, color: 'text.secondary', fontWeight: 700 }}>
          {aliveCount(game)}/{game.players.length} en vie
        </Typography>
        <Button
          size="small"
          onClick={() => setBoardOpen(true)}
          startIcon={<AssignmentRoundedIcon />}
          sx={{
            ...glassStyle(isDark),
            borderRadius: 5,
            px: 1.5,
            fontWeight: 800,
            color: 'text.primary',
          }}
        >
          Tableau
        </Button>
      </Stack>

      <AnimatePresence mode="wait">
        <Box
          key={`${game.phase}-${game.night}`}
          component={m.div}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.35 }}
        >
          {game.phase === 'night' && <NightScreen game={game} onChange={onChange} />}
          {game.phase === 'dawn' && <DawnScreen game={game} onChange={onChange} />}
          {game.phase === 'day' && <DayScreen game={game} onChange={onChange} />}
          {game.phase === 'over' && <OverScreen game={game} onNewGame={onNewGame} />}
        </Box>
      </AnimatePresence>

      <NarratorBoard open={boardOpen} onClose={() => setBoardOpen(false)} game={game} />
    </Container>
  );
}

// ----------------------------------------------------------------------

function OverScreen({ game, onNewGame }) {
  const isDark = useIsDark();
  const winner = WINNERS[game.winner] ?? WINNERS.personne;

  return (
    <Stack spacing={2.5}>
      <Stack
        alignItems="center"
        sx={{
          ...glassStyle(isDark),
          borderRadius: 4,
          p: 3,
          textAlign: 'center',
          borderColor: winner.color,
          boxShadow: `0 0 50px -10px ${winner.color}`,
        }}
      >
        <Box
          component={m.div}
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 10 }}
          sx={{ fontSize: 72, lineHeight: 1 }}
        >
          {winner.icon}
        </Box>
        <Typography variant="h3" sx={{ mt: 1.5, fontWeight: 900, fontSize: { xs: 28, sm: 36 } }}>
          {winner.title}
        </Typography>
        <Typography sx={{ mt: 0.5, color: 'text.secondary' }}>{winner.text}</Typography>
      </Stack>

      <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
        Les cartes révélées
      </Typography>
      <Stack spacing={1}>
        {withIndex(game).map((p, i) => (
          <Box
            key={p.index}
            component={m.div}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
            sx={{ ...glassStyle(isDark), borderRadius: 2.5, p: 1 }}
          >
            <PlayerLine
              player={p}
              right={
                <Box sx={{ fontSize: 18 }}>
                  {game.lovers?.includes(p.index) ? '❤️ ' : ''}
                  {p.alive ? '✅' : '🪦'}
                </Box>
              }
            />
          </Box>
        ))}
      </Stack>

      <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
        Résumé de la partie
      </Typography>
      <JournalList game={game} />

      <ActionBar>
        <HomeButton />
        <Button
          fullWidth
          size="large"
          variant="contained"
          startIcon={<ReplayRoundedIcon />}
          onClick={onNewGame}
          sx={goldButton}
        >
          Nouvelle partie
        </Button>
      </ActionBar>
    </Stack>
  );
}
