'use client';

import { useEffect, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';

type ThemeMode = 'light' | 'dark';

export function useTheme() {
  const [savedTheme, setSavedTheme] = useLocalStorage<ThemeMode>('privacy-hub-theme', 'light');
  const [theme, setTheme] = useState<ThemeMode>(savedTheme);

  useEffect(() => {
    setTheme(savedTheme);
  }, [savedTheme]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.setAttribute('data-theme', theme);
    setSavedTheme(theme);
  }, [savedTheme, setSavedTheme, theme]);

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));

  return { theme, toggleTheme };
}
