'use client';

import { useTheme } from './ThemeProvider';
import { Sun, Moon } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-xl border border-ink-200 dark:border-ink-800 bg-ink-100 dark:bg-ink-800" />
    );
  }

  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label="Chuyển chế độ sáng/tối"
      title={isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
      className="relative flex items-center justify-center w-10 h-10 rounded-xl border border-ink-200 dark:border-ink-700/80 bg-white dark:bg-ink-800/90 text-ink-700 dark:text-ink-200 hover:text-accent-600 dark:hover:text-accent-400 hover:border-accent-300 dark:hover:border-accent-500/50 shadow-sm transition-all duration-200 cursor-pointer"
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-white transition-transform duration-300 rotate-0 hover:rotate-45" />
      ) : (
        <Moon className="w-5 h-5 text-ink-700 transition-transform duration-300 rotate-0 hover:-rotate-12" />
      )}
    </button>
  );
}
