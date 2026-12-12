import { m } from 'framer-motion';
import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';

import { endPhase, applyVote, playerName, startNight } from 'src/data/narrator';

import { DeathList, HunterPanel } from './dawn-screen';
import { ActionBar, HomeButton, goldButton } from '../action-bar';
import { useIsDark, glassStyle } from '../../components/use-is-dark';
import { Notice, ScriptBox, StepHeader, PlayerPicker } from './shared';

// ----------------------------------------------------------------------

export function DayScreen({ game, onChange }) {
  const [target, setTarget] = useState([]);
  const voted = game.day?.voted;
  const hunterPending = game.hunterQueue.length > 0;

  const handleVote = (value) => {
    onChange(applyVote(game, value));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (voted) {
    const deaths = game.day.deaths ?? [];
    return (
      <Stack spacing={2}>
        <StepHeader icon="⚖️" title="Verdict du village" />
        <ScriptBox
          text={
            game.day.target == null
              ? 'Le village n’a pas réussi à se décider : personne n’est éliminé aujourd’hui.'
              : `Le village a tranché : ${playerName(game, game.day.target)} est éliminé(e). Révèle ta carte !`
          }
        />
        <DeathList game={game} deaths={deaths} emptyText="Personne n’est éliminé aujourd’hui" />

        {game.powersLost && game.players[game.day.target]?.role === 'ancien' && (
          <Notice icon="👴" color="#A1887F">
            <b>L’Ancien a été éliminé par le village !</b> Tous les villageois perdent leurs
            pouvoirs spéciaux.
          </Notice>
        )}

        {hunterPending && <HunterPanel game={game} where="day" onChange={onChange} />}

        <ActionBar>
          <HomeButton />
          <Button
            fullWidth
            size="large"
            variant="contained"
            disabled={hunterPending}
            onClick={() => {
              onChange(endPhase(game, startNight));
              window.scrollTo({ top: 0 });
            }}
            sx={goldButton}
          >
            {hunterPending ? '🎯 Le Chasseur doit tirer' : '🌙 La nuit tombe'}
          </Button>
        </ActionBar>
      </Stack>
    );
  }

  return (
    <Stack spacing={2}>
      <StepHeader icon="☀️" title={`Jour ${game.night} : débat`} />
      <ScriptBox text="Villageois, vous avez la parole. Débattez, puis votez pour éliminer celui que vous soupçonnez." />

      <DebateTimer />

      <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
        Qui est éliminé par le vote ?
      </Typography>
      <PlayerPicker game={game} value={target} onChange={setTarget} accent="#FFAB00" badge="⚖️" />

      <ActionBar>
        <HomeButton />
        <Button
          size="large"
          color="inherit"
          onClick={() => handleVote(null)}
          sx={{ borderRadius: 3, px: 1.5, whiteSpace: 'nowrap' }}
        >
          Personne
        </Button>
        <Button
          fullWidth
          size="large"
          variant="contained"
          disabled={!target.length}
          onClick={() => handleVote(target[0])}
          sx={goldButton}
        >
          {target.length ? `Éliminer ${playerName(game, target[0])}` : 'Choisir un joueur'}
        </Button>
      </ActionBar>
    </Stack>
  );
}

// ----------------------------------------------------------------------

const DURATIONS = [60, 120, 180, 300];

function DebateTimer() {
  const isDark = useIsDark();
  const [duration, setDuration] = useState(180);
  const [left, setLeft] = useState(180);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          if (navigator.vibrate) navigator.vibrate([300, 100, 300]);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const pick = (d) => {
    setDuration(d);
    setLeft(d);
    setRunning(false);
  };

  const mm = String(Math.floor(left / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');
  const urgent = left <= 15 && left > 0;

  return (
    <Box sx={{ ...glassStyle(isDark), borderRadius: 3, p: 2 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography
          component={m.div}
          animate={urgent && running ? { scale: [1, 1.08, 1] } : { scale: 1 }}
          transition={{ duration: 1, repeat: urgent && running ? Infinity : 0 }}
          sx={{
            fontFamily: 'monospace',
            fontWeight: 900,
            fontSize: 40,
            color: left === 0 ? 'error.main' : urgent ? 'warning.main' : 'text.primary',
          }}
        >
          {mm}:{ss}
        </Typography>
        <Stack direction="row" spacing={1}>
          <IconButton
            aria-label="Recommencer"
            onClick={() => pick(duration)}
            sx={{ border: '1px solid', borderColor: 'divider' }}
          >
            <ReplayRoundedIcon />
          </IconButton>
          <IconButton
            aria-label={running ? 'Pause' : 'Démarrer'}
            onClick={() => (left === 0 ? pick(duration) : setRunning((r) => !r))}
            sx={{
              width: 52,
              height: 52,
              color: '#1A1208',
              background: 'linear-gradient(145deg, #F3D79A 0%, #E8B85C 55%, #B9862E 100%)',
            }}
          >
            {running ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
          </IconButton>
        </Stack>
      </Stack>

      <LinearProgress
        variant="determinate"
        value={(left / duration) * 100}
        color={urgent || left === 0 ? 'error' : 'primary'}
        sx={{ mt: 1.5, height: 6, borderRadius: 3 }}
      />

      <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
        {DURATIONS.map((d) => (
          <Chip
            key={d}
            size="small"
            variant="outlined"
            label={`${d / 60} min`}
            onClick={() => pick(d)}
            sx={{
              fontWeight: 700,
              color: d === duration ? '#1A1208' : 'text.primary',
              bgcolor: d === duration ? 'primary.main' : 'transparent',
              borderColor: d === duration ? 'primary.main' : 'divider',
              '&&:hover': { bgcolor: d === duration ? 'primary.light' : 'action.hover' },
            }}
          />
        ))}
      </Stack>
    </Box>
  );
}
