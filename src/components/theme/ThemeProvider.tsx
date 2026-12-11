'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { ThemeId, THEME_OPTIONS, THEME_STORAGE_KEY } from '@/lib/themes';

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (id: ThemeId) => void;
}

const VALID_THEMES = new Set<ThemeId>(['default', ...THEME_OPTIONS.map((t) => t.id)]);

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'default',
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>('default');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
      const initial: ThemeId = saved && VALID_THEMES.has(saved) ? saved : 'default';
      setThemeState(initial);
      document.documentElement.setAttribute('data-theme', initial);
    } catch {
      document.documentElement.setAttribute('data-theme', 'default');
    }
  }, []);

  const setTheme = (id: ThemeId) => {
    const next: ThemeId = VALID_THEMES.has(id) ? id : 'default';
    setThemeState(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage quota / privacy mode errors
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
