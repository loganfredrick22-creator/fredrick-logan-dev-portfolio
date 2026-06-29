import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export default function ThemeToggle({ theme, toggleTheme }: ThemeToggleProps) {
  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="cursor-pointer p-2 rounded-lg transition-colors duration-300 hover:bg-[var(--bg-tertiary)]"
    >
      {theme === 'dark' ? (
        <Sun size={20} className="text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors" />
      ) : (
        <Moon size={20} className="text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors" />
      )}
    </button>
  );
}
