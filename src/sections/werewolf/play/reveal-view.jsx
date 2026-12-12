import { keyframes } from '@emotion/react';
import { m, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

import { startGame } from 'src/data/narrator';
import { avatarColor } from 'src/data/storage';
import { TEAMS, getRoleBySlug } from 'src/data/roles';

import { NewGameButton } from './new-game-button';
import { PageTitle } from '../components/page-title';
import { useIsDark } from '../components/use-is-dark';
import { RoleInfoSheet } from '../components/role-info-sheet';
import { ActionBar, HomeButton, goldButton } from './action-bar';

// ----------------------------------------------------------------------

const HIDE_DELAY = 550; // temps pour recacher la carte avant de passer au joueur suivant

const startPulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(232,184,92,0.6), 0 8px 24px -8px rgba(232,184,92,0.9); }
  70% { box-shadow: 0 0 0 14px rgba(232,184,92,0), 0 8px 24px -8px rgba(232,184,92,0.9); }
  100% { box-shadow: 0 0 0 0 rgba(232,184,92,0), 0 8px 24px -8px rgba(232,184,92,0.9); }
`;

// ----------------------------------------------------------------------

export function RevealView({ game, onChange, onNewGame }) {
  if (game.phase === 'done') {
    return (
      <DoneScreen game={game} onStart={() => onChange(startGame(game))} onNewGame={onNewGame} />
    );
  }

  return <RevealScreen game={game} onChange={onChange} onNewGame={onNewGame} />;
}

// ----------------------------------------------------------------------

function RevealScreen({ game, onChange, onNewGame }) {
  const isDark = useIsDark();
  const [revealed, setRevealed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const index = game.revealIndex;
  const total = game.players.length;
  const player = game.players[index];
  const role = getRoleBySlug(player.role);
  const team = TEAMS[role.team];
  const isLast = index === total - 1;

  const handleNext = () => {
    // 1. on recache la carte, 2. puis on passe au joueur suivant
    setRevealed(false);
    setInfoOpen(false);
    setBusy(true);
    timer.current = setTimeout(() => {
      onChange(isLast ? { ...game, phase: 'done' } : { ...game, revealIndex: index + 1 });
      setBusy(false);
    }, HIDE_DELAY);
  };

  return (
    <Container maxWidth="sm" sx={{ pt: 1 }}>
      {/* Progression */}
      <Stack spacing={1} sx={{ mb: 2.5 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="baseline">
          <Typography variant="overline" sx={{ color: 'text.secondary' }}>
            Distribution des rôles
          </Typography>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
              Joueur {index + 1} / {total}
            </Typography>
            <NewGameButton variant="icon" onNewGame={onNewGame} />
          </Stack>
        </Stack>
        <Stack direction="row" spacing={0.5}>
          {game.players.map((p, i) => (
            <Box
              key={p.name}
              sx={{
                flex: 1,
                height: 5,
                borderRadius: 3,
                bgcolor: i < index ? 'primary.main' : i === index ? 'primary.light' : 'divider',
                boxShadow: i === index ? '0 0 10px rgba(232,184,92,0.8)' : 'none',
                transition: 'all 0.4s ease',
              }}
            />
          ))}
        </Stack>
      </Stack>

      {/* Nom du joueur */}
      <AnimatePresence mode="wait">
        <Stack
          key={index}
          component={m.div}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          alignItems="center"
          spacing={1}
          sx={{ textAlign: 'center', mb: 2.5 }}
        >
          <Avatar
            sx={{
              width: 56,
              height: 56,
              fontSize: 24,
              fontWeight: 900,
              color: '#fff',
              bgcolor: avatarColor(player.name),
              boxShadow: `0 0 24px ${avatarColor(player.name)}88`,
            }}
          >
            {player.name[0]?.toUpperCase()}
          </Avatar>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            C’est au tour de
          </Typography>
          <Typography
            sx={{
              fontFamily: (theme) => theme.typography.fontSecondaryFamily,
              fontWeight: 900,
              fontSize: { xs: 32, sm: 40 },
              lineHeight: 1.1,
              color: isDark ? 'primary.light' : 'primary.darker',
            }}
          >
            {player.name}
          </Typography>
        </Stack>
      </AnimatePresence>

      {/* Carte */}
      <Box sx={{ perspective: 1400, display: 'flex', justifyContent: 'center' }}>
        <AnimatePresence mode="wait">
          <Box
            key={index}
            component={m.div}
            initial={{ opacity: 0, x: 120, rotate: 12 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -120, rotate: -12 }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
            sx={{ width: { xs: '66vw', sm: 300 }, maxWidth: 300 }}
          >
            <FlipCard
              role={role}
              revealed={revealed}
              onTap={() => !busy && setRevealed((r) => !r)}
            />
          </Box>
        </AnimatePresence>
      </Box>

      {/* Infos du rôle / consigne */}
      <Box sx={{ minHeight: 140, mt: 2.5, textAlign: 'center' }}>
        <AnimatePresence mode="wait">
          {revealed ? (
            <Stack
              key="role"
              component={m.div}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.35 } }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
              alignItems="center"
              spacing={0.75}
            >
              <Typography variant="h4" sx={{ fontWeight: 900 }}>
                {role.icon} {role.name}
              </Typography>
              <Box
                sx={{
                  px: 1.5,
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
                {team.icon} Camp : {team.label}
              </Box>
              <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 360 }}>
                {role.power}
              </Typography>
              <Button
                size="small"
                variant="outlined"
                color="inherit"
                startIcon={<MenuBookRoundedIcon />}
                onClick={() => setInfoOpen(true)}
                sx={{ mt: 0.5, borderRadius: 5, px: 2, fontWeight: 800, borderColor: 'divider' }}
              >
                Que fait ce rôle ?
              </Button>
            </Stack>
          ) : (
            <Typography
              key="hint"
              component={m.p}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              variant="body2"
              sx={{ color: 'text.secondary', maxWidth: 340, mx: 'auto' }}
            >
              📱 Passe le téléphone à <b>{player.name}</b>.<br />
              Les autres, ne regardez pas !
            </Typography>
          )}
        </AnimatePresence>
      </Box>

      <RoleInfoSheet role={role} open={infoOpen} onClose={() => setInfoOpen(false)} />

      <ActionBar>
        <HomeButton />
        {revealed ? (
          <Button
            fullWidth
            size="large"
            variant="contained"
            onClick={handleNext}
            disabled={busy}
            endIcon={isLast ? <CheckRoundedIcon /> : <ArrowForwardRoundedIcon />}
            sx={goldButton}
          >
            {isLast ? 'Terminer' : 'Suivant'}
          </Button>
        ) : (
          <Button
            fullWidth
            size="large"
            variant="contained"
            onClick={() => setRevealed(true)}
            disabled={busy}
            startIcon={<VisibilityRoundedIcon />}
            sx={goldButton}
          >
            Voir ma carte
          </Button>
        )}
      </ActionBar>
    </Container>
  );
}

// ----------------------------------------------------------------------

function FlipCard({ role, revealed, onTap }) {
  return (
    <Box
      component={m.div}
      onTap={onTap}
      animate={{ rotateY: revealed ? 180 : 0 }}
      transition={{ type: 'spring', stiffness: 80, damping: 14 }}
      sx={{
        position: 'relative',
        width: 1,
        aspectRatio: '3 / 4',
        transformStyle: 'preserve-3d',
        cursor: 'pointer',
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      {/* Dos de la carte */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          borderRadius: 3,
          overflow: 'hidden',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          display: 'grid',
          placeItems: 'center',
          background:
            'repeating-linear-gradient(45deg, #0F1626 0 12px, #121B2E 12px 24px), #0B1224',
          border: '3px solid rgba(232,184,92,0.7)',
          boxShadow: '0 0 40px -6px rgba(232,184,92,0.6), 0 25px 50px -12px rgba(0,0,0,0.8)',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 10,
            borderRadius: 2,
            border: '1px solid rgba(232,184,92,0.35)',
          }}
        />
        <Box
          component="img"
          src="/logo/logo1.jpeg"
          alt=""
          draggable={false}
          sx={{
            width: '70%',
            aspectRatio: '1',
            objectFit: 'cover',
            borderRadius: '50%',
            border: '2px solid rgba(232,184,92,0.6)',
            boxShadow: '0 0 30px rgba(232,184,92,0.35)',
          }}
        />
        <Typography
          sx={{
            position: 'absolute',
            bottom: 18,
            color: '#F3D79A',
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          Touchez pour voir
        </Typography>
      </Box>

      {/* Face : le rôle */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          borderRadius: 3,
          overflow: 'hidden',
          transform: 'rotateY(180deg)',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          border: `2px solid ${role.color}`,
          boxShadow: `0 0 50px -6px ${role.color}, 0 25px 50px -12px rgba(0,0,0,0.8)`,
        }}
      >
        <Box
          component="img"
          src={role.image}
          alt={role.name}
          draggable={false}
          sx={{ width: 1, height: 1, objectFit: 'cover' }}
        />
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------

function DoneScreen({ game, onStart, onNewGame }) {
  return (
    <Container maxWidth="sm" sx={{ pt: 2 }}>
      <PageTitle
        title="Tout le monde a sa carte !"
        subtitle="Posez le téléphone au centre de la table. Le meneur peut lancer la partie."
      />

      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: 'repeat(4, 1fr)',
          justifyItems: 'center',
        }}
      >
        {game.players.map((p, i) => (
          <Stack
            key={p.name}
            component={m.div}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: i * 0.05 }}
            alignItems="center"
            spacing={0.5}
            sx={{ minWidth: 0, maxWidth: 1 }}
          >
            <Box sx={{ position: 'relative' }}>
              <Avatar
                sx={{
                  width: 52,
                  height: 52,
                  fontWeight: 900,
                  color: '#fff',
                  bgcolor: avatarColor(p.name),
                }}
              >
                {p.name[0]?.toUpperCase()}
              </Avatar>
              <Box
                sx={{
                  position: 'absolute',
                  right: -4,
                  bottom: -4,
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: 'success.main',
                  color: '#fff',
                  border: '2px solid',
                  borderColor: 'background.default',
                }}
              >
                <CheckRoundedIcon sx={{ fontSize: 14 }} />
              </Box>
            </Box>
            <Typography variant="caption" noWrap sx={{ maxWidth: 72, fontWeight: 700 }}>
              {p.name}
            </Typography>
          </Stack>
        ))}
      </Box>

      <Stack alignItems="center" sx={{ mt: 3 }}>
        <NewGameButton onNewGame={onNewGame} />
      </Stack>

      <ActionBar>
        <HomeButton />
        <Button
          fullWidth
          size="large"
          variant="contained"
          onClick={onStart}
          startIcon={<PlayArrowRoundedIcon />}
          sx={{
            ...goldButton,
            fontSize: 20,
            letterSpacing: 2,
            animation: `${startPulse} 2s infinite`,
          }}
        >
          START
        </Button>
      </ActionBar>
    </Container>
  );
}
