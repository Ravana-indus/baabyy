import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import {supabase} from '../lib/supabase';

interface ThemeColors {
  primary: string;
  primary_hover: string;
  secondary: string;
  accent: string;
}

interface ThemeContextType {
  theme: ThemeColors;
  loading: boolean;
  reloadTheme: () => Promise<void>;
}

const LS_KEY = 'baabyy_theme';

const defaultTheme: ThemeColors = {
  primary: '#6098BC',
  primary_hover: '#3E7A9E',
  secondary: '#D27286',
  accent: '#9778C5',
};

const ThemeContext = createContext<ThemeContextType>({
  theme: defaultTheme,
  loading: true,
  reloadTheme: async () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

function applyThemeToDOM(t: ThemeColors) {
  const root = document.documentElement;
  root.style.setProperty('--bb-primary', t.primary);
  root.style.setProperty('--bb-primary-hover', t.primary_hover);
  root.style.setProperty('--bb-secondary', t.secondary);
  root.style.setProperty('--bb-accent', t.accent);
}

export function ThemeProvider({children}: {children: ReactNode}) {
  const [theme, setTheme] = useState<ThemeColors>(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? {...defaultTheme, ...JSON.parse(raw)} : defaultTheme;
    } catch { return defaultTheme; }
  });
  const [loading, setLoading] = useState(true);

  async function reloadTheme() {
    try {
      const {data} = await supabase.from('store_settings').select('key, value').eq('is_public', true);
      if (data) {
        const update: Partial<ThemeColors> = {};
        data.forEach(({key, value}) => {
          if (key in defaultTheme) update[key as keyof ThemeColors] = value as string;
        });
        const newTheme = {...defaultTheme, ...update};
        localStorage.setItem(LS_KEY, JSON.stringify(newTheme));
        setTheme(newTheme);
        applyThemeToDOM(newTheme);
      }
    } catch (e) { console.error('Failed to reload theme:', e); }
  }

  useEffect(() => {
    (async () => {
      try {
        applyThemeToDOM(theme);
        const {data} = await supabase.from('store_settings').select('key, value').eq('is_public', true);
        if (data && data.length > 0) {
          const update: Partial<ThemeColors> = {};
          data.forEach(({key, value}) => {
            if (key in defaultTheme) update[key as keyof ThemeColors] = value as string;
          });
          const newTheme = {...defaultTheme, ...update};
          localStorage.setItem(LS_KEY, JSON.stringify(newTheme));
          setTheme(newTheme);
          applyThemeToDOM(newTheme);
        }
      } catch (e) { console.error('Failed to load theme:', e); }
      finally { setLoading(false); }
    })();
  }, []);

  return (
    <ThemeContext.Provider value={{theme, loading, reloadTheme}}>
      {children}
    </ThemeContext.Provider>
  );
}
