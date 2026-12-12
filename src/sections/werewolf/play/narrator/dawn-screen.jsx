import { useState } from 'react';
import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import {
  endPhase,
  startDay,
  roleName,
  playerName,
  hunterShoot,
  DEATH_CAUSES,
  playersWithRoles,
} from 'src/data/narrator';

import { ActionBar, HomeButton, goldButton } from '../action-bar';
import { useIsDark, glassStyle } from '../../components/use-is-dark';
import { Notice, ScriptBox, PlayerLine, StepHeader, PlayerPicker } from './shared';

// ----------------------------------------------------------------------

export function DawnScreen({ game, onChange }) {
  const deaths = game.dawn?.deaths ?? [];
  const growl = game.dawn?.growl;
  const bearTamer = playersWithRoles(game, ['ours'])[0];
  const hunterPending = game.hunterQueue.length > 0;

  const names = deaths.map(
    (d) => `${playerName(game, d.index)} (${roleName(game.players[d.index].role)})`
  );
  const script = deaths.length
    ? `Le village se réveille… et découvre que ${names.join(' et ')} ${deaths.length > 1 ? 'n’ont' : 'n’a'} pas survécu.`
    : 'Le village se réveille… Miracle ! Personne n’est mort cette nuit.';

  return (
    <Stack spacing={2}>
      <StepHeader icon="🌅" title={`Aube du jour ${game.night}`} />

      <ScriptBox text={script} />

      <DeathList game={game} deaths={deaths} emptyText="Personne n’est mort cette nuit ✨" />

      {growl != null && bearTamer && (
        <Notice icon="🐻" color={growl ? '#E53935' : '#795548'}>
          {growl ? (
            <>
              <b>L’ours grogne !</b> Un Loup-Garou est assis à côté de {bearTamer.name}. Annoncez-le
              au village : « Grrrr… l’ours grogne ! »
            </>
          ) : (
            <>L’ours reste silencieux : aucun loup à côté de {bearTamer.name}.</>
          )}
        </Notice>
      )}

      {hunterPending && <HunterPanel game={game} where="dawn" onChange={onChange} />}

      <ActionBar>
        <HomeButton />
        <Button
          fullWidth
          size="large"
          variant="contained"
          disabled={hunterPending}
          onClick={() => {
            onChange(endPhase(game, startDay));
            window.scrollTo({ top: 0 });
          }}
          sx={goldButton}
        >
          {hunterPending ? '🎯 Le Chasseur doit tirer' : '⚖️ Passer au débat'}
        </Button>
      </ActionBar>
    </Stack>
  );
}

// ----------------------------------------------------------------------

export function DeathList({ game, deaths, emptyText }) {
  const isDark = useIsDark();

  if (!deaths.length) {
    return (
      <Box sx={{ ...glassStyle(isDark), borderRadius: 3, p: 2.5, textAlign: 'center' }}>
        <Typography sx={{ fontWeight: 700 }}>{emptyText}</Typography>
      </Box>
    );
  }

  return (
    <Stack spacing={1.25}>
      {deaths.map((d, i) => {
        const cause = DEATH_CAUSES[d.cause];
        return (
          <Box
            key={`${d.index}-${d.cause}`}
            component={m.div}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.12 }}
            sx={{
              ...glassStyle(isDark),
              borderRadius: 3,
              p: 1.5,
              borderColor: 'rgba(229,57,53,0.45)',
            }}
          >
            <PlayerLine
              player={{ ...game.players[d.index], index: d.index }}
              right={
                <Box sx={{ textAlign: 'right', maxWidth: '45%' }}>
                  <Box sx={{ fontSize: 22 }}>{cause.icon}</Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.2 }}>
                    {cause.label}
                  </Typography>
                </Box>
              }
            />
          </Box>
        );
      })}
    </Stack>
  );
}

// ----------------------------------------------------------------------

export function HunterPanel({ game, where, onChange }) {
  const isDark = useIsDark();
  const [target, setTarget] = useState([]);
  const hunter = game.players[game.hunterQueue[0]];

  return (
    <Box
      component={m.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      sx={{
        ...glassStyle(isDark),
        borderRadius: 3,
        p: 2,
        borderColor: '#FF8F00',
        boxShadow: '0 0 30px -8px #FF8F00',
      }}
    >
      <Stack spacing={1.5}>
        <StepHeader
          roleSlug="chasseur"
          title="Le Chasseur tire !"
          players={[{ ...hunter, index: -1 }]}
        />
        <ScriptBox text="Chasseur, dans ton dernier souffle, désigne le joueur que tu emportes avec toi." />
        <PlayerPicker game={game} value={target} onChange={setTarget} accent="#FF8F00" badge="🎯" />
        <Stack direction="row" spacing={1}>
          <Button color="inherit" onClick={() => onChange(hunterShoot(game, null, where))}>
            Ne tire pas
          </Button>
          <Button
            fullWidth
            variant="contained"
            disabled={!target.length}
            onClick={() => {
              onChange(hunterShoot(game, target[0], where));
              setTarget([]);
            }}
            sx={{
              borderRadius: 2.5,
              fontWeight: 800,
              bgcolor: '#FF8F00',
              '&:hover': { bgcolor: '#FFA000' },
            }}
          >
            🎯 Tirer{target.length ? ` sur ${playerName(game, target[0])}` : ''}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
