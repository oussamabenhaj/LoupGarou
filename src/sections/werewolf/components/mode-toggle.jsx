import { m, AnimatePresence } from 'framer-motion';

import IconButton from '@mui/material/IconButton';
import { useColorScheme } from '@mui/material/styles';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';

import { useSettingsContext } from 'src/components/settings';

import { useIsDark, glassStyle } from './use-is-dark';

// ----------------------------------------------------------------------

export function ModeToggle({ sx }) {
  const isDark = useIsDark();
  const { setMode } = useColorScheme();
  const settings = useSettingsContext();

  const handleToggle = () => {
    const next = isDark ? 'light' : 'dark';
    setMode(next);
    settings.setField('colorScheme', next);
  };

  return (
    <IconButton
      onClick={handleToggle}
      aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      sx={{
        ...glassStyle(isDark),
        width: 44,
        height: 44,
        overflow: 'hidden',
        color: isDark ? 'primary.light' : 'primary.dark',
        ...sx,
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={isDark ? 'moon' : 'sun'}
          initial={{ y: 24, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -24, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.25 }}
          style={{ display: 'flex' }}
        >
          {isDark ? <DarkModeRoundedIcon /> : <LightModeRoundedIcon />}
        </m.span>
      </AnimatePresence>
    </IconButton>
  );
}
