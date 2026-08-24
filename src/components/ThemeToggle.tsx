import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={() => setIsDark((prev) => !prev)}
      aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
      title={isDark ? 'Светлая тема' : 'Тёмная тема'}
      className="focus-ring relative flex h-7 w-[52px] flex-shrink-0 cursor-pointer items-center rounded-full border border-border-button bg-bg p-1 transition-colors duration-300"
    >
      <Sun size={12} className="absolute left-[6px] text-muted" />
      <Moon size={12} className="absolute right-[6px] text-muted" />
      <span
        className={`relative z-10 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-on-accent shadow-sm transition-transform duration-300 ease-in-out ${
          isDark ? 'translate-x-[24px]' : 'translate-x-0'
        }`}
      >
        {isDark ? <Moon size={12} /> : <Sun size={12} />}
      </span>
    </button>
  );
}
