import 'src/global.css';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import { usePathname } from 'src/routes/hooks';

import { themeConfig, ThemeProvider } from 'src/theme';

import { ProgressBar } from 'src/components/progress-bar';
import { MotionLazy } from 'src/components/animate/motion-lazy';
import { SettingsDrawer, defaultSettings, SettingsProvider } from 'src/components/settings';

import { WerewolfSplash } from 'src/sections/werewolf/werewolf-splash';

import { AuthProvider } from 'src/auth/context/jwt';

const SPLASH_DURATION = 3.2;

// ----------------------------------------------------------------------

export default function App({ children }) {
  useScrollToTop();

  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), SPLASH_DURATION * 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AuthProvider>
      <SettingsProvider defaultSettings={defaultSettings}>
        <ThemeProvider
          noSsr
          defaultMode={themeConfig.defaultMode}
          modeStorageKey={themeConfig.modeStorageKey}
        >
          <MotionLazy>
            <ProgressBar />
            <SettingsDrawer defaultSettings={defaultSettings} />
            <AnimatePresence>
              {showSplash && (
                <WerewolfSplash
                  key="splash"
                  duration={SPLASH_DURATION}
                  onSkip={() => setShowSplash(false)}
                />
              )}
            </AnimatePresence>
            {children}
          </MotionLazy>
        </ThemeProvider>
      </SettingsProvider>
    </AuthProvider>
  );
}

// ----------------------------------------------------------------------

function useScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
