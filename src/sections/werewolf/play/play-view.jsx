import { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import FlagRoundedIcon from '@mui/icons-material/FlagRounded';
import StyleRoundedIcon from '@mui/icons-material/StyleRounded';
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

import { startGame } from 'src/data/narrator';
import { loadJSON, saveJSON, STORAGE_KEYS } from 'src/data/storage';
import {
  dealGame,
  validateNames,
  normalizeSetup,
  getComposition,
  suggestedWolves,
  createDefaultSetup,
} from 'src/data/game';

import { StepRoles } from './step-roles';
import { StepNames } from './step-names';
import { RevealView } from './reveal-view';
import { StepSummary } from './step-summary';
import { PageTitle } from '../components/page-title';
import { StepPlayerCount } from './step-player-count';
import { useIsDark } from '../components/use-is-dark';
import { NarratorView } from './narrator/narrator-view';
import { ActionBar, HomeButton, goldButton } from './action-bar';

// ----------------------------------------------------------------------

const STEPS = [
  { label: 'Joueurs', title: 'Nombre de joueurs', icon: GroupsRoundedIcon },
  { label: 'Rôles', title: 'Choix des rôles', icon: StyleRoundedIcon },
  { label: 'Noms', title: 'Noms des joueurs', icon: BadgeRoundedIcon },
  { label: 'Prêt', title: 'Récapitulatif', icon: FlagRoundedIcon },
];

const slide = {
  enter: (dir) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
};

// ----------------------------------------------------------------------

export function PlayView() {
  const isDark = useIsDark();

  const [setup, setSetup] = useState(() =>
    normalizeSetup({ ...createDefaultSetup(), ...loadJSON(STORAGE_KEYS.setup, {}) })
  );
  const [participants, setParticipants] = useState(() => loadJSON(STORAGE_KEYS.participants, []));
  const [direction, setDirection] = useState(1);
  const [showErrors, setShowErrors] = useState(false);
  const [saveNew, setSaveNew] = useState(true);
  const [game, setGame] = useState(() => {
    const saved = loadJSON(STORAGE_KEYS.game, null);
    // ignore l'ancien format (sans phase)
    if (!saved?.phase) return null;
    return saved.phase === 'started' ? startGame(saved) : saved;
  });
  const [shake, setShake] = useState(0);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.setup, setup);
  }, [setup]);

  useEffect(() => {
    if (game) saveJSON(STORAGE_KEYS.game, game);
    else localStorage.removeItem(STORAGE_KEYS.game);
  }, [game]);

  const { step } = setup;
  const compo = getComposition(setup);
  const nameErrors = validateNames(setup.players);
  const namesValid = nameErrors.every((e) => !e);

  const update = (partial) => setSetup((prev) => normalizeSetup({ ...prev, ...partial }));

  const goTo = (target) => {
    setDirection(target > step ? 1 : -1);
    update({ step: target });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const saveNewParticipants = () => {
    if (!saveNew) return;
    const known = participants.map((p) => p.toLowerCase());
    const fresh = setup.players
      .map((p) => p.trim())
      .filter((p) => p && !known.includes(p.toLowerCase()));
    if (fresh.length) {
      const next = [...participants, ...fresh];
      setParticipants(next);
      saveJSON(STORAGE_KEYS.participants, next);
    }
  };

  const handleNext = () => {
    if (step === 1 && !compo.valid) {
      setShake((s) => s + 1);
      return;
    }
    if (step === 2) {
      if (!namesValid) {
        setShowErrors(true);
        setShake((s) => s + 1);
        return;
      }
      saveNewParticipants();
    }
    if (step === 3) {
      // Distribution aléatoire des cartes
      setGame(dealGame(setup));
      window.scrollTo({ top: 0 });
      return;
    }
    goTo(step + 1);
  };

  /**
   * mode : 'redeal' (mêmes joueurs et rôles, cartes redistribuées)
   *        'edit'   (retour au récapitulatif)
   *        'reset'  (tout recommencer)
   */
  const handleNewGame = (mode = 'edit') => {
    setShowErrors(false);
    setDirection(-1);
    if (mode === 'redeal') {
      setGame(dealGame(setup));
      return;
    }
    setGame(null);
    if (mode === 'reset') setSetup(createDefaultSetup());
    else update({ step: 3 });
  };

  if (game) {
    // 1. chaque joueur découvre sa carte, 2. le meneur dirige la partie
    if (game.phase === 'reveal' || game.phase === 'done') {
      return <RevealView game={game} onChange={setGame} onNewGame={handleNewGame} />;
    }
    return <NarratorView game={game} onChange={setGame} onNewGame={handleNewGame} />;
  }

  const current = STEPS[step];

  return (
    <Container maxWidth="md" sx={{ pt: 1 }}>
      <PageTitle
        title="Nouvelle partie"
        subtitle={`Étape ${step + 1} sur ${STEPS.length} · ${current.title}`}
      />

      {/* Stepper */}
      <Stack direction="row" alignItems="center" sx={{ mb: 3.5, px: { xs: 0, sm: 4 } }}>
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const done = i < step;
          const active = i === step;

          return (
            <Stack
              key={s.label}
              direction="row"
              alignItems="center"
              sx={{ flex: i < STEPS.length - 1 ? 1 : 'none' }}
            >
              <Stack
                alignItems="center"
                spacing={0.5}
                onClick={() => done && goTo(i)}
                sx={{ cursor: done ? 'pointer' : 'default', position: 'relative' }}
              >
                <Box
                  component={m.div}
                  animate={{ scale: active ? 1.12 : 1 }}
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    color: done || active ? '#1A1208' : 'text.disabled',
                    background:
                      done || active
                        ? 'linear-gradient(145deg, #F3D79A 0%, #E8B85C 55%, #B9862E 100%)'
                        : isDark
                          ? 'rgba(255,255,255,0.06)'
                          : 'rgba(110,74,18,0.08)',
                    boxShadow: active ? '0 0 20px rgba(232,184,92,0.7)' : 'none',
                    border: '1px solid',
                    borderColor: done || active ? 'transparent' : 'divider',
                    transition: 'background 0.3s ease',
                  }}
                >
                  <Icon fontSize="small" />
                </Box>
                <Typography
                  sx={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: active ? 'text.primary' : 'text.disabled',
                  }}
                >
                  {s.label}
                </Typography>
              </Stack>

              {i < STEPS.length - 1 && (
                <Box
                  sx={{
                    flex: 1,
                    height: 3,
                    mx: 0.75,
                    mb: 2.5,
                    borderRadius: 2,
                    bgcolor: 'divider',
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    component={m.div}
                    initial={false}
                    animate={{ width: done ? '100%' : '0%' }}
                    transition={{ duration: 0.4 }}
                    sx={{ height: 1, bgcolor: 'primary.main' }}
                  />
                </Box>
              )}
            </Stack>
          );
        })}
      </Stack>

      {/* Contenu de l'étape */}
      <AnimatePresence mode="wait" custom={direction}>
        <Box
          key={step}
          component={m.div}
          custom={direction}
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        >
          {step === 0 && (
            <StepPlayerCount
              value={setup.playerCount}
              onChange={(n) => update({ playerCount: n, wolfCount: suggestedWolves(n) })}
            />
          )}
          {step === 1 && <StepRoles setup={setup} onChange={update} />}
          {step === 2 && (
            <StepNames
              players={setup.players}
              errors={nameErrors}
              showErrors={showErrors}
              participants={participants}
              saveNew={saveNew}
              onToggleSaveNew={setSaveNew}
              onChange={(players) => update({ players })}
            />
          )}
          {step === 3 && <StepSummary setup={setup} />}
        </Box>
      </AnimatePresence>

      {step === 2 && showErrors && !namesValid && (
        <Typography
          variant="caption"
          sx={{ display: 'block', mt: 2, textAlign: 'center', color: 'error.main' }}
        >
          Chaque joueur doit avoir un nom unique.
        </Typography>
      )}

      {/* Actions (remplacent la barre du bas) */}
      <ActionBar>
        <HomeButton />
        <AnimatePresence initial={false}>
          {step > 0 && (
            <Box
              component={m.div}
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              sx={{ display: 'flex', overflow: 'hidden' }}
            >
              <Button
                size="large"
                color="inherit"
                onClick={() => goTo(step - 1)}
                startIcon={<ArrowBackRoundedIcon />}
                sx={{ borderRadius: 3, px: 1.5, whiteSpace: 'nowrap' }}
              >
                Retour
              </Button>
            </Box>
          )}
        </AnimatePresence>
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
            color="primary"
            onClick={handleNext}
            endIcon={step === 3 ? null : <ArrowForwardRoundedIcon />}
            sx={goldButton}
          >
            {step === 3 ? '🐺 Lancer' : 'Suivant'}
          </Button>
        </Box>
      </ActionBar>
    </Container>
  );
}
