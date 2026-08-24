import { Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-2 border-t border-border-strong px-4 py-5 text-center text-xs text-footer sm:flex-row sm:gap-4 sm:px-6 sm:text-left md:px-10 md:py-6">
      <span className="flex items-center gap-1.5">
        <Code2 size={14} />
        Даниил Крысанов — Frontend-разработчик
      </span>
      <span>© 2026 · React · TypeScript · Vite · Claude Code · Claude Design</span>
    </footer>
  );
}
