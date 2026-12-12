import { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';

import { RouterLink } from 'src/routes/components';

import { loadJSON, saveJSON, avatarColor, STORAGE_KEYS } from 'src/data/storage';

import { PageTitle } from './components/page-title';
import { useIsDark, glassStyle } from './components/use-is-dark';

// ----------------------------------------------------------------------

export function ParticipantsView() {
  const isDark = useIsDark();
  const glass = glassStyle(isDark);

  const [participants, setParticipants] = useState(() => loadJSON(STORAGE_KEYS.participants, []));
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    saveJSON(STORAGE_KEYS.participants, participants);
  }, [participants]);

  const handleAdd = (event) => {
    event.preventDefault();
    const value = name.trim();
    if (!value) return;
    if (participants.some((p) => p.toLowerCase() === value.toLowerCase())) {
      setError('Ce participant existe déjà');
      return;
    }
    setParticipants((prev) => [value, ...prev]);
    setName('');
    setError('');
  };

  const handleRemove = (target) => {
    setParticipants((prev) => prev.filter((p) => p !== target));
  };

  return (
    <Container maxWidth="sm" sx={{ pt: 1 }}>
      <PageTitle
        title="Participants"
        subtitle="Enregistrez vos joueurs habituels pour lancer une partie en un éclair."
      />

      {/* Ajout */}
      <Box
        component={m.form}
        onSubmit={handleAdd}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        sx={{ ...glass, borderRadius: 4, p: 1.5, mb: 3 }}
      >
        <TextField
          fullWidth
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError('');
          }}
          placeholder="Nom du participant"
          error={!!error}
          helperText={error}
          slotProps={{
            htmlInput: { maxLength: 20, enterKeyHint: 'done' },
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={!name.trim()}
                    startIcon={<PersonAddRoundedIcon />}
                    sx={{ borderRadius: 2.5 }}
                  >
                    Ajouter
                  </Button>
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
        <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
          {participants.length} participant{participants.length > 1 ? 's' : ''}
        </Typography>
        {participants.length > 0 && (
          <Button size="small" color="inherit" component={RouterLink} href="/jouer">
            Lancer une partie →
          </Button>
        )}
      </Stack>

      {/* Liste */}
      {participants.length === 0 ? (
        <Stack
          component={m.div}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          alignItems="center"
          spacing={1}
          sx={{ ...glass, borderRadius: 4, py: 6, px: 3, textAlign: 'center' }}
        >
          <Box
            component={m.div}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            sx={{ fontSize: 56 }}
          >
            🏚️
          </Box>
          <Typography variant="h6">Le village est vide…</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Ajoutez vos premiers participants ci-dessus.
          </Typography>
        </Stack>
      ) : (
        <Stack spacing={1.25}>
          <AnimatePresence initial={false}>
            {participants.map((participant) => (
              <Stack
                key={participant}
                component={m.div}
                layout
                initial={{ opacity: 0, x: -40, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 80, transition: { duration: 0.2 } }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                direction="row"
                alignItems="center"
                spacing={1.5}
                sx={{ ...glass, borderRadius: 3, pl: 1.5, pr: 1, py: 1 }}
              >
                <Avatar
                  sx={{
                    width: 42,
                    height: 42,
                    fontWeight: 800,
                    color: '#fff',
                    bgcolor: avatarColor(participant),
                  }}
                >
                  {participant[0]?.toUpperCase()}
                </Avatar>
                <Typography sx={{ flex: 1, minWidth: 0, fontWeight: 700 }} noWrap>
                  {participant}
                </Typography>
                <IconButton
                  aria-label={`Supprimer ${participant}`}
                  onClick={() => handleRemove(participant)}
                  sx={{ color: 'error.main' }}
                >
                  <DeleteOutlineRoundedIcon />
                </IconButton>
              </Stack>
            ))}
          </AnimatePresence>
        </Stack>
      )}
    </Container>
  );
}
