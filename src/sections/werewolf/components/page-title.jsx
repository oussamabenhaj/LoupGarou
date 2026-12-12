import { m } from 'framer-motion';

import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useIsDark } from './use-is-dark';

// ----------------------------------------------------------------------

export function PageTitle({ title, subtitle, sx }) {
  const isDark = useIsDark();

  return (
    <Stack alignItems="center" sx={{ textAlign: 'center', mb: 3, ...sx }}>
      <Typography
        component={m.h1}
        variant="h3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 110, damping: 16 }}
        sx={{
          fontWeight: 900,
          fontSize: { xs: 30, sm: 42 },
          background: isDark
            ? 'linear-gradient(180deg, #FFF3D6 0%, #E8B85C 60%, #B9862E 100%)'
            : 'linear-gradient(180deg, #B9862E 0%, #8A5A14 60%, #4A2F08 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {title}
      </Typography>

      {subtitle && (
        <Typography
          component={m.p}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          sx={{ mt: 0.75, color: 'text.secondary', maxWidth: 440, fontSize: { xs: 14, sm: 16 } }}
        >
          {subtitle}
        </Typography>
      )}
    </Stack>
  );
}
