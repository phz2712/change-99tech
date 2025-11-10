export type Theme = 'light' | 'dark'

const THEME_KEY = 'theme-preference';

export const getSystemTheme = (): 'light' | 'dark' => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const getThemePreference = (): Theme => {
  const stored = localStorage.getItem(THEME_KEY) as Theme | null;
  return stored || 'light';
};

export const applyTheme = (theme: Theme): void => {
  const root = document.documentElement;
  
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
};

export const setTheme = (theme: Theme): void => {
  localStorage.setItem(THEME_KEY, theme);
  applyTheme(theme);
};

export const initTheme = (): void => {
  const theme = getThemePreference();
  applyTheme(theme);
  
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    const currentTheme = getThemePreference();
    if (currentTheme === 'light') {
      applyTheme('light');
    }
  });
};
