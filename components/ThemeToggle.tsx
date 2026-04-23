'use client';

import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle day and night mode"
      className="fixed top-5 right-5 z-[80] h-12 w-24 rounded-full glass p-1"
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 360, damping: 22 }}
        className="relative h-full w-full"
      >
        <motion.div
          animate={{ x: isDark ? 0 : 46 }}
          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
          className="absolute top-0 h-10 w-10 rounded-full bg-[var(--accent)]"
        />
        <div className="absolute inset-0 flex items-center justify-between px-2 text-[var(--text)]">
          <motion.span animate={{ opacity: isDark ? 1 : 0.5 }}>
            <Moon size={16} />
          </motion.span>
          <motion.span animate={{ opacity: isDark ? 0.5 : 1 }}>
            <Sun size={16} />
          </motion.span>
        </div>
      </motion.div>
    </button>
  );
}
