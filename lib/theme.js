import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_THEME, themes } from '../data/portfolio';

const ThemeContext = createContext({ theme: DEFAULT_THEME, setTheme: () => {} });

const isValid = (id) => themes.some((t) => t.id === id);

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(DEFAULT_THEME);

  // Sync with the value applied pre-paint by the inline script in _document.
  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (isValid(current)) setThemeState(current);
  }, []);

  const setTheme = useCallback((id) => {
    if (!isValid(id)) return;
    document.documentElement.setAttribute('data-theme', id);
    try {
      localStorage.setItem('theme', id);
    } catch {}
    setThemeState(id);
  }, []);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
