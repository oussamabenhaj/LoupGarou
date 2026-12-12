import { useRef } from 'react';
import { m, AnimatePresence } from 'framer-motion';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';
import ClearAllRoundedIcon from '@mui/icons-material/ClearAllRounded';

import { avatarColor } from 'src/data/storage';

import { useIsDark, glassStyle } from '../components/use-is-dark';

// ----------------------------------------------------------------------

export function StepNames({
  players,
  errors,
  showErrors,
  participants,
  saveNew,
  onToggleSaveNew,
  onChange,
}) {
  const isDark = useIsDark();
  const glass = glassStyle(isDark);
  const inputsRef = useRef([]);

  const used = players.map((p) => p.trim().toLowerCase());
  const available = participants.filter((name) => !used.includes(name.toLowerCase()));
  const firstEmpty = players.findIndex((p) => !p.trim());
  const filled = players.filter((p) => p.trim()).length;

  const setName = (index, value) => {
    const next = [...players];
    next[index] = value;
    onChange(next);
  };

  const addFromParticipants = (name) => {
    if (firstEmpty === -1) return;
    setName(firstEmpty, name);
  };

  const handleKeyDown = (event, index) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      inputsRef.current[index + 1]?.focus();
    }
  };

  return (
    <Stack spacing={2.5}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography sx={{ color: 'text.secondary' }}>
          <b>{filled}</b> / {players.length} noms saisis
        </Typography>
        <Button
          size="small"
          color="inherit"
          startIcon={<ClearAllRoundedIcon />}
          onClick={() => onChange(players.map(() => ''))}
          disabled={filled === 0}
        >
          Tout effacer
        </Button>
      </Stack>

      {/* Participants enregistrés */}
      {participants.length > 0 && (
        <Box sx={{ ...glass, borderRadius: 3, p: 1.5 }}>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700 }}>
            Ajout rapide depuis vos participants
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mt: 1 }}>
            <AnimatePresence>
              {available.map((name) => (
                <Chip
                  key={name}
                  component={m.div}
                  layout
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  avatar={
                    <Avatar
                      sx={{ bgcolor: `${avatarColor(name)} !important`, color: '#fff !important' }}
                    >
                      {name[0]?.toUpperCase()}
                    </Avatar>
                  }
                  label={name}
                  onClick={() => addFromParticipants(name)}
                  disabled={firstEmpty === -1}
                  variant="outlined"
                />
              ))}
            </AnimatePresence>
            {available.length === 0 && (
              <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                Tous vos participants sont déjà ajoutés.
              </Typography>
            )}
          </Stack>
        </Box>
      )}

      {/* Champs des joueurs */}
      <Box
        sx={{
          display: 'grid',
          gap: 1.5,
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
        }}
      >
        {players.map((name, index) => {
          const error = showErrors ? errors[index] : '';
          const label = name.trim();

          return (
            <Stack
              key={index}
              component={m.div}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: Math.min(index * 0.04, 0.6) }}
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ ...glass, borderRadius: 3, pl: 1.25, pr: 1.5, py: 1 }}
            >
              <Avatar
                sx={{
                  width: 40,
                  height: 40,
                  fontWeight: 800,
                  color: '#fff',
                  bgcolor: label ? avatarColor(label) : 'action.disabledBackground',
                  transition: 'background-color 0.3s ease',
                }}
              >
                {label ? label[0].toUpperCase() : index + 1}
              </Avatar>
              <TextField
                inputRef={(el) => {
                  inputsRef.current[index] = el;
                }}
                fullWidth
                size="small"
                variant="standard"
                placeholder={`Joueur ${index + 1}`}
                value={name}
                onChange={(e) => setName(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                error={!!error}
                helperText={error || ' '}
                slotProps={{
                  htmlInput: {
                    maxLength: 20,
                    enterKeyHint: index === players.length - 1 ? 'done' : 'next',
                  },
                  formHelperText: { sx: { m: 0, minHeight: 0, lineHeight: 1.2, fontSize: 11 } },
                }}
                sx={{ '& .MuiInput-input': { fontWeight: 700, fontSize: 16 } }}
              />
            </Stack>
          );
        })}
      </Box>

      <FormControlLabel
        control={<Switch checked={saveNew} onChange={(e) => onToggleSaveNew(e.target.checked)} />}
        label={
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Enregistrer les nouveaux noms dans mes participants
          </Typography>
        }
      />
    </Stack>
  );
}
