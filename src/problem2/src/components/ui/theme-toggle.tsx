import { Moon, Sun } from 'lucide-react';
import { Button } from './button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './tooltip';
import { setTheme, getThemePreference, type Theme } from '@/lib/theme';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const [currentTheme, setCurrentTheme] = useState<Theme>(getThemePreference());

  useEffect(() => {
    // Sync with any external theme changes
    const interval = setInterval(() => {
      const theme = getThemePreference();
      if (theme !== currentTheme) {
        setCurrentTheme(theme);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [currentTheme]);

  const handleThemeChange = () => {
    const themes: Theme[] = ['light', 'dark'];
    const currentIndex = themes.indexOf(currentTheme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(nextTheme);
    setCurrentTheme(nextTheme);
  };

  const icons = {
    light: <Sun className="h-6 w-6" />,
    dark: <Moon className="h-6 w-6" />,
  };

  const labels = {
    light: 'Light mode',
    dark: 'Dark mode',
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="icon"
						className='h-8 w-8'
            onClick={handleThemeChange}
            aria-label={`Switch to ${labels[currentTheme]}`}
          >
            {icons[currentTheme]}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{labels[currentTheme]}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
