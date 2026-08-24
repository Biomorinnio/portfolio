import { useEffect, useState } from 'react';
import { Code2, Layers, Send, Sparkles, Wrench, type LucideIcon } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '#projects', label: 'Проекты', icon: Layers },
  { href: '#ai', label: 'AI-workflow', icon: Sparkles },
  { href: '#stack', label: 'Стек', icon: Wrench },
  { href: '#contact', label: 'Контакты', icon: Send },
];

export default function Header() {
  const [activeHref, setActiveHref] = useState<string | null>(null);

  useEffect(() => {
    function syncWithHash() {
      setActiveHref(window.location.hash || null);
    }
    syncWithHash();
    window.addEventListener('hashchange', syncWithHash);
    return () => window.removeEventListener('hashchange', syncWithHash);
  }, []);

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border-strong px-4 py-4 sm:px-6 sm:py-5 md:px-10">
      <a href="#" className="focus-ring flex items-center gap-3 rounded-lg">
        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
          <Code2 size={18} />
        </span>
        <div className="flex flex-col leading-tight">
          <span className="font-heading text-[17px] font-bold text-fg">Даниил Крысанов</span>
          <span className="font-mono text-[11px] uppercase tracking-wide text-muted">Frontend-разработчик</span>
        </div>
      </a>

      <div className="contents sm:order-2 sm:flex sm:items-center sm:gap-4">
        <nav
          aria-label="Основная навигация"
          className="order-2 grid w-full grid-cols-1 gap-2 text-[13px] text-muted min-[400px]:grid-cols-2 sm:order-none sm:flex sm:w-auto sm:flex-wrap"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={`focus-ring flex w-full items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 transition-colors sm:w-auto ${
                  isActive
                    ? 'border-accent-border bg-accent-soft text-accent'
                    : 'border-border bg-bg hover:border-accent-border hover:bg-accent-soft hover:text-accent'
                }`}
              >
                <item.icon size={14} />
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="order-1 sm:order-none">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
