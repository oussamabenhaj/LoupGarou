import { useColorScheme } from '@mui/material/styles';

// ----------------------------------------------------------------------

export function useIsDark() {
  const { mode, systemMode } = useColorScheme();
  const resolved = mode === 'system' ? systemMode : mode;
  return resolved !== 'light';
}

export function glassStyle(isDark) {
  return isDark
    ? {
        bgcolor: 'rgba(18, 24, 38, 0.55)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
      }
    : {
        bgcolor: 'rgba(255, 253, 248, 0.7)',
        border: '1px solid rgba(110, 74, 18, 0.14)',
        boxShadow: '0 4px 20px -8px rgba(110, 74, 18, 0.25)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
      };
}
