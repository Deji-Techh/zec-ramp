import { Moon, Sun } from 'lucide-react';
import { useThemeStore } from '../store/theme.ts';
import { Button } from './ui/Button.tsx';

export default function ThemeToggle() {
  const { mode, toggle } = useThemeStore();
  return (
    <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
      {mode === 'light' ? <Sun size={16} /> : <Moon size={16} />}
    </Button>
  );
}
