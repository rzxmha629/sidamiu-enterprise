import { useState, useEffect, useMemo } from 'react';

type Theme = 'light' | 'dark';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem('sidamiu_theme');
    return (stored as Theme) || 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('sidamiu_theme', theme);
  }, [theme]);

  const toggleTheme = useMemo(() => {
    return () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, []);

  const isDark = useMemo(() => theme === 'dark', [theme]);

  return {
    theme,
    setTheme,
    toggleTheme,
    isDark,
  };
}