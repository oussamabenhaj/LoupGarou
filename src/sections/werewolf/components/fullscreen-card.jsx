import { useState } from 'react';
import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';

import { RoleInfoSheet } from './role-info-sheet';

// ----------------------------------------------------------------------

/** Carte du rôle en plein écran (pour la montrer à un joueur). Touchez pour fermer. */
export function FullscreenCard({ role, open, onClose, caption }) {
  const [infoOpen, setInfoOpen] = useState(false);
  if (!role) return null;

  return (
    <Dialog
      fullScreen
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            bgcolor: 'rgba(3,5,10,0.97)',
            backgroundImage: `radial-gradient(circle at 50% 40%, ${role.color}40 0%, transparent 60%)`,
            color: '#fff',
          },
        },
      }}
    >
      <IconButton
        aria-label="Fermer"
        onClick={onClose}
        sx={{
          position: 'absolute',
          top: 'calc(env(safe-area-inset-top) + 12px)',
          right: 12,
          zIndex: 2,
          color: '#fff',
          bgcolor: 'rgba(255,255,255,0.12)',
          '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' },
        }}
      >
        <CloseRoundedIcon />
      </IconButton>

      <Stack
        onClick={onClose}
        alignItems="center"
        justifyContent="center"
        sx={{
          flex: 1,
          px: 2,
          pt: 'calc(env(safe-area-inset-top) + 56px)',
          pb: 'calc(env(safe-area-inset-bottom) + 16px)',
          cursor: 'pointer',
          perspective: 1400,
        }}
      >
        {caption && (
          <Typography
            component={m.p}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            sx={{ mb: 2, color: 'rgba(255,255,255,0.75)', fontWeight: 700, textAlign: 'center' }}
          >
            {caption}
          </Typography>
        )}

        <Box
          component={m.img}
          src={role.image}
          alt={role.name}
          draggable={false}
          initial={{ rotateY: 180, scale: 0.6, opacity: 0 }}
          animate={{ rotateY: 0, scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 90, damping: 14 }}
          sx={{
            width: 'auto',
            maxWidth: '92vw',
            height: 'auto',
            maxHeight: '68dvh',
            aspectRatio: '3 / 4',
            objectFit: 'cover',
            borderRadius: 4,
            border: `3px solid ${role.color}`,
            boxShadow: `0 0 80px -10px ${role.color}, 0 30px 60px -15px rgba(0,0,0,0.9)`,
          }}
        />

        <Typography
          component={m.h2}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }}
          sx={{
            mt: 2.5,
            fontFamily: (theme) => theme.typography.fontSecondaryFamily,
            fontWeight: 900,
            fontSize: { xs: 30, sm: 40 },
            textAlign: 'center',
            textShadow: `0 0 30px ${role.color}`,
          }}
        >
          {role.icon} {role.name}
        </Typography>

        <Stack direction="row" spacing={1.5} sx={{ mt: 2 }} onClick={(e) => e.stopPropagation()}>
          <Button
            variant="outlined"
            startIcon={<MenuBookRoundedIcon />}
            onClick={() => setInfoOpen(true)}
            sx={{ borderRadius: 3, color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}
          >
            Description
          </Button>
        </Stack>

        <Typography variant="caption" sx={{ mt: 1.5, color: 'rgba(255,255,255,0.45)' }}>
          Touchez l’écran pour fermer
        </Typography>
      </Stack>

      <RoleInfoSheet role={role} open={infoOpen} onClose={() => setInfoOpen(false)} />
    </Dialog>
  );
}
