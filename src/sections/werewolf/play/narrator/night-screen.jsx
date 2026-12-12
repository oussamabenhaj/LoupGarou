import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import FullscreenRoundedIcon from '@mui/icons-material/FullscreenRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

import { getRoleBySlug } from 'src/data/roles';
import {
  hasPower,
  isWolfRole,
  playerName,
  stepStatus,
  NIGHT_STEPS,
  stepPlayers,
  resolveNight,
  getNightSteps,
  canValidateStep,
  playersWithRoles,
} from 'src/data/narrator';

import { ActionBar, HomeButton, goldButton } from '../action-bar';
import { FullscreenCard } from '../../components/fullscreen-card';
import { useIsDark, glassStyle } from '../../components/use-is-dark';
import { Notice, ScriptBox, PlayerLine, StepHeader, PlayerPicker } from './shared';

// ----------------------------------------------------------------------

export function NightScreen({ game, onChange }) {
  const isDark = useIsDark();
  const [shake, setShake] = useState(0);
  const [direction, setDirection] = useState(1);

  const steps = getNightSteps(game);
  const stepIndex = Math.min(game.stepIndex, steps.length - 1);
  const stepId = steps[stepIndex];
  const info = NIGHT_STEPS[stepId];
  const status = stepStatus(game, stepId);
  const isLast = stepIndex === steps.length - 1;

  const go = (target) => {
    setDirection(target > stepIndex ? 1 : -1);
    onChange({ ...game, stepIndex: target });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    if (!canValidateStep(game, stepId)) {
      setShake((s) => s + 1);
      return;
    }
    if (isLast) {
      onChange(resolveNight(game));
      window.scrollTo({ top: 0 });
    } else {
      go(stepIndex + 1);
    }
  };

  return (
    <Box>
      {/* Progression des étapes de la nuit */}
      <Stack direction="row" spacing={0.75} sx={{ mb: 2.5, overflowX: 'auto', pb: 0.5 }}>
        {steps.map((s, i) => {
          const stepInfo = NIGHT_STEPS[s];
          const role = stepInfo.role ? getRoleBySlug(stepInfo.role) : null;
          const done = i < stepIndex;
          const active = i === stepIndex;
          return (
            <Box
              key={s}
              onClick={() => i < stepIndex && go(i)}
              sx={{
                flexShrink: 0,
                px: 1.25,
                py: 0.5,
                borderRadius: 5,
                fontSize: 12,
                fontWeight: 800,
                whiteSpace: 'nowrap',
                cursor: done ? 'pointer' : 'default',
                color: active ? '#1A1208' : done ? 'text.primary' : 'text.disabled',
                bgcolor: active
                  ? 'primary.main'
                  : isDark
                    ? 'rgba(255,255,255,0.06)'
                    : 'rgba(110,74,18,0.06)',
                border: '1px solid',
                borderColor: active ? 'primary.main' : 'divider',
                opacity: done ? 0.75 : 1,
              }}
            >
              {done ? '✓ ' : ''}
              {role ? role.icon : stepInfo.icon} {role ? role.name.replace('Les ', '') : 'Sommeil'}
            </Box>
          );
        })}
      </Stack>

      <AnimatePresence mode="wait" custom={direction}>
        <Stack
          key={`${game.night}-${stepId}`}
          component={m.div}
          custom={direction}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -60 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          spacing={2}
        >
          <StepHeader
            roleSlug={info.role}
            icon={info.icon}
            title={info.title}
            players={stepPlayers(game, stepId)}
          />

          <ScriptBox text={info.wake} />

          {status.active ? (
            <StepBody stepId={stepId} game={game} onChange={onChange} shake={shake} />
          ) : (
            <Notice>
              <b>{status.reason}</b>
              <br />
              Appelez-le quand même pour ne rien révéler : attendez quelques secondes, puis passez à
              la suite.
            </Notice>
          )}

          {info.end && <ScriptBox label="Puis dites" text={info.end} />}
        </Stack>
      </AnimatePresence>

      <ActionBar>
        <HomeButton />
        {stepIndex > 0 && (
          <IconButton
            aria-label="Étape précédente"
            onClick={() => go(stepIndex - 1)}
            sx={{ width: 52, height: 52, border: '1px solid', borderColor: 'divider' }}
          >
            <ArrowBackRoundedIcon />
          </IconButton>
        )}
        <Box
          component={m.div}
          key={shake}
          animate={shake ? { x: [0, -10, 10, -6, 6, 0] } : {}}
          transition={{ duration: 0.4 }}
          sx={{ flex: 1, display: 'flex' }}
        >
          <Button
            fullWidth
            size="large"
            variant="contained"
            onClick={handleNext}
            endIcon={isLast ? null : <ArrowForwardRoundedIcon />}
            sx={goldButton}
          >
            {isLast ? '☀️ Le jour se lève' : 'Suivant'}
          </Button>
        </Box>
      </ActionBar>
    </Box>
  );
}

// ----------------------------------------------------------------------

function StepBody({ stepId, game, onChange, shake }) {
  const isDark = useIsDark();
  const a = game.actions;
  const setActions = (partial) => onChange({ ...game, actions: { ...a, ...partial } });
  const one = (list) => (list.length ? list[0] : null);
  const asList = (v) => (v == null ? [] : [v]);

  switch (stepId) {
    case 'sleep': {
      const steps = getNightSteps(game).slice(1);
      return (
        <Box sx={{ ...glassStyle(isDark), borderRadius: 3, p: 2 }}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            Programme de la nuit {game.night}
          </Typography>
          <Stack spacing={0.75}>
            {steps.map((s, i) => (
              <Typography key={s} variant="body2" sx={{ color: 'text.secondary' }}>
                {i + 1}. {NIGHT_STEPS[s].title}
              </Typography>
            ))}
          </Stack>
        </Box>
      );
    }

    case 'cupidon':
      return (
        <Stack spacing={1.5}>
          <Hint shake={shake} error={game.lovers?.length !== 2}>
            Choisissez les <b>2 amoureux</b> ({game.lovers?.length ?? 0}/2) — Cupidon peut se
            choisir lui-même.
          </Hint>
          <PlayerPicker
            game={game}
            max={2}
            value={game.lovers ?? []}
            onChange={(v) => onChange({ ...game, lovers: v.length ? v : null })}
            accent="#EC407A"
            badge="💘"
          />
        </Stack>
      );

    case 'amoureux': {
      const lovers = game.lovers.map((i) => ({ ...game.players[i], index: i }));
      const mixed =
        lovers.some((p) => isWolfRole(p.role)) && lovers.some((p) => !isWolfRole(p.role));
      return (
        <Stack spacing={1.5}>
          <Box sx={{ ...glassStyle(isDark), borderRadius: 3, p: 2 }}>
            <Stack spacing={1.5}>
              {lovers.map((p) => (
                <PlayerLine key={p.index} player={p} right={<Box sx={{ fontSize: 22 }}>❤️</Box>} />
              ))}
            </Stack>
          </Box>
          <Notice icon="👆" color="#F48FB1">
            Touchez discrètement l’épaule des deux amoureux pour qu’ils se réveillent.
          </Notice>
          {mixed && (
            <Notice icon="⚔️" color="#E53935">
              <b>Couple mixte !</b> Un loup et un non-loup : ils forment un camp à part et doivent
              être les deux derniers survivants pour gagner.
            </Notice>
          )}
        </Stack>
      );
    }

    case 'salvateur':
      return (
        <Stack spacing={1.5}>
          <Hint>Qui le Salvateur protège-t-il ? (facultatif)</Hint>
          <PlayerPicker
            game={game}
            value={asList(a.protect)}
            onChange={(v) => setActions({ protect: one(v) })}
            disabledReason={(p) =>
              p.index === game.lastProtected ? 'Protégé la nuit dernière' : null
            }
            accent="#29B6F6"
            badge="🛡️"
          />
        </Stack>
      );

    case 'voyante': {
      const target = a.seer != null ? { ...game.players[a.seer], index: a.seer } : null;
      return (
        <Stack spacing={1.5}>
          <Hint>Quel joueur la Voyante désigne-t-elle ?</Hint>
          <PlayerPicker
            game={game}
            value={asList(a.seer)}
            onChange={(v) => setActions({ seer: one(v) })}
            disabledReason={(p) => (p.role === 'voyante' ? 'C’est la Voyante' : null)}
            accent="#7E57C2"
            badge="🔮"
          />
          <AnimatePresence>
            {target && (
              <Box
                component={m.div}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                sx={{
                  ...glassStyle(isDark),
                  borderRadius: 3,
                  p: 2,
                  borderColor: '#7E57C2',
                  boxShadow: '0 0 24px -6px #7E57C2',
                }}
              >
                <Typography variant="overline" sx={{ color: '#9575CD' }}>
                  Montrez ce rôle à la Voyante
                </Typography>
                <PlayerLine player={target} sx={{ mt: 1 }} />
                <ShowCardButton
                  slug={target.role}
                  caption={`${target.name} est…`}
                  color="#7E57C2"
                />
              </Box>
            )}
          </AnimatePresence>
        </Stack>
      );
    }

    case 'loups': {
      const littleGirl = playersWithRoles(game, ['petite-fille'])[0];
      return (
        <Stack spacing={1.5}>
          <Hint shake={shake} error={a.wolfVictim == null}>
            Choisissez la <b>victime</b> des Loups-Garous.
          </Hint>
          <PlayerPicker
            game={game}
            value={asList(a.wolfVictim)}
            onChange={(v) => setActions({ wolfVictim: one(v) })}
            disabledReason={(p) => (isWolfRole(p.role) ? 'Loup-Garou' : null)}
            accent="#E53935"
            badge="🎯"
          />
          {littleGirl && hasPower(game, 'petite-fille') && (
            <Notice icon="👧" color="#FFD54F">
              La Petite Fille (<b>{littleGirl.name}</b>) peut entrouvrir les yeux pour espionner les
              loups… gare à elle si elle se fait prendre !
            </Notice>
          )}
        </Stack>
      );
    }

    case 'loup-blanc':
      return (
        <Stack spacing={1.5}>
          <Hint>Le Loup-Garou Blanc dévore-t-il un loup ? (facultatif)</Hint>
          <PlayerPicker
            game={game}
            value={asList(a.whiteVictim)}
            onChange={(v) => setActions({ whiteVictim: one(v) })}
            disabledReason={(p) =>
              p.role === 'loup-garou'
                ? null
                : p.role === 'loup-garou-blanc'
                  ? 'Lui-même'
                  : 'Pas un loup'
            }
            accent="#B0BEC5"
            badge="❄️"
          />
        </Stack>
      );

    case 'sorciere':
      return <WitchBody game={game} setActions={setActions} />;

    default:
      return null;
  }
}

// ----------------------------------------------------------------------

function WitchBody({ game, setActions }) {
  const isDark = useIsDark();
  const a = game.actions;
  const victim =
    a.wolfVictim != null ? { ...game.players[a.wolfVictim], index: a.wolfVictim } : null;
  const protectedVictim = victim && a.protect === victim.index;

  return (
    <Stack spacing={1.5}>
      {/* Victime de la nuit */}
      <Box sx={{ ...glassStyle(isDark), borderRadius: 3, p: 2, borderColor: '#E5393588' }}>
        <Typography variant="overline" sx={{ color: '#EF5350' }}>
          Montrez la victime à la Sorcière
        </Typography>
        {victim ? (
          <PlayerLine player={victim} sx={{ mt: 1 }} right={<Box sx={{ fontSize: 22 }}>🎯</Box>} />
        ) : (
          <Typography sx={{ color: 'text.secondary' }}>Aucune victime cette nuit.</Typography>
        )}
        {protectedVictim && (
          <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#29B6F6' }}>
            🛡️ Protégé par le Salvateur : il survivra de toute façon.
          </Typography>
        )}
      </Box>

      {/* Potion de vie */}
      {game.potions.life ? (
        <Button
          size="large"
          variant={a.witchSave ? 'contained' : 'outlined'}
          disabled={!victim}
          onClick={() => setActions({ witchSave: !a.witchSave })}
          sx={{
            borderRadius: 3,
            justifyContent: 'flex-start',
            py: 1.5,
            fontWeight: 800,
            color: a.witchSave ? '#0B2A0D' : '#66BB6A',
            borderColor: '#66BB6A',
            bgcolor: a.witchSave ? '#66BB6A' : 'transparent',
            '&:hover': {
              bgcolor: a.witchSave ? '#81C784' : 'rgba(102,187,106,0.12)',
              borderColor: '#66BB6A',
            },
          }}
        >
          🧪{' '}
          {a.witchSave ? `Potion de vie utilisée sur ${victim?.name}` : 'Utiliser la potion de vie'}
        </Button>
      ) : (
        <Notice icon="🧪" color="#9E9E9E">
          Potion de vie déjà utilisée.
        </Notice>
      )}

      {/* Potion de mort */}
      {game.potions.death ? (
        <>
          <Typography variant="subtitle2">☠️ Potion de mort (facultatif)</Typography>
          <PlayerPicker
            game={game}
            value={a.witchKill == null ? [] : [a.witchKill]}
            onChange={(v) => setActions({ witchKill: v.length ? v[0] : null })}
            accent="#8E24AA"
            badge="☠️"
          />
        </>
      ) : (
        <Notice icon="☠️" color="#9E9E9E">
          Potion de mort déjà utilisée.
        </Notice>
      )}

      {a.witchKill != null && (
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {playerName(game, a.witchKill)} sera empoisonné(e) à l’aube.
        </Typography>
      )}
    </Stack>
  );
}

// ----------------------------------------------------------------------

/** Bouton qui affiche la carte du rôle en plein écran (à montrer à un joueur). */
function ShowCardButton({ slug, caption, color }) {
  const [open, setOpen] = useState(false);
  const role = getRoleBySlug(slug);

  return (
    <>
      <Button
        fullWidth
        size="large"
        variant="contained"
        startIcon={<FullscreenRoundedIcon />}
        onClick={() => setOpen(true)}
        sx={{
          mt: 1.5,
          borderRadius: 3,
          fontWeight: 800,
          color: '#fff',
          bgcolor: color,
          boxShadow: `0 8px 24px -8px ${color}`,
          '&:hover': { bgcolor: color, filter: 'brightness(1.15)' },
        }}
      >
        Montrer la carte en plein écran
      </Button>
      <FullscreenCard role={role} open={open} onClose={() => setOpen(false)} caption={caption} />
    </>
  );
}

// ----------------------------------------------------------------------

function Hint({ children, error, shake }) {
  return (
    <Typography
      component={m.p}
      key={error ? shake : 'ok'}
      animate={error && shake ? { x: [0, -8, 8, -4, 4, 0] } : {}}
      variant="body2"
      sx={{ color: error && shake ? 'error.main' : 'text.secondary', fontWeight: 600 }}
    >
      {children}
    </Typography>
  );
}
