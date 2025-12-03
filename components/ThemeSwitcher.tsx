
import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Monitor } from 'lucide-react';

const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const cycleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  const getIcon = () => {
    switch (theme) {
      case 'light': return <Sun className="w-6 h-6" />;
      case 'dark': return <Moon className="w-6 h-6" />;
      case 'system': return <Monitor className="w-6 h-6" />;
    }
  };

  const getLabel = () => {
    switch (theme) {
      case 'light': return 'Mode Clair';
      case 'dark': return 'Mode Sombre';
      case 'system': return 'Système';
    }
  };

  return (
    <button
      onClick={cycleTheme}
      className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full backdrop-blur-md border border-indigo-100/50 dark:border-indigo-500/30 shadow-lg shadow-indigo-500/20 transition-all duration-300 flex items-center justify-center bg-white/80 dark:bg-slate-800/80 text-indigo-600 dark:text-indigo-400 hover:scale-110 hover:bg-indigo-50 dark:hover:bg-slate-700 group"
      title={`Thème actuel : ${getLabel()}`}
    >
      <div className="relative">
        {getIcon()}
      </div>
      <span className="absolute right-full mr-4 px-3 py-1 bg-slate-800 dark:bg-white text-white dark:text-slate-900 text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        {getLabel()}
      </span>
    </button>
  );
};

export default ThemeSwitcher;
