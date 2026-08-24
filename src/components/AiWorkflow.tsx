import { Bot, Eye, FileText, Sparkles, type LucideIcon } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const STEPS: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: '01 · Спецификация',
    text: 'OpenSpec формализует задачи для AI-агента.',
    icon: FileText,
  },
  {
    title: '02 · Реализация',
    text: 'Claude Code и Codex берут рутину: типы, тесты, рефакторинг.',
    icon: Bot,
  },
  {
    title: '03 · Ревью',
    text: 'Каждая AI-генерация проходит тот же ревью, что и код коллег.',
    icon: Eye,
  },
];

export default function AiWorkflow() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <div
      ref={reveal.ref}
      id="ai"
      className={`rounded-[14px] border-2 border-accent-border bg-accent-soft p-7 ${reveal.className}`}
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-surface text-accent-hover">
          <Sparkles size={18} />
        </span>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wide text-accent-hover">Как я работаю с AI</div>
          <h3 className="m-0 font-heading text-xl font-bold text-fg">AI как часть инженерного процесса</h3>
        </div>
      </div>
      <p className="m-0 mb-[18px] text-sm text-body">
        Использую Claude Code и Codex ежедневно внутри дисциплинированного процесса: сначала спецификация,
        потом реализация, потом ревью.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {STEPS.map((step) => (
          <div key={step.title}>
            <step.icon className="mb-1.5 text-accent-hover" size={16} />
            <div className="mb-1.5 font-mono text-xs text-accent-hover">{step.title}</div>
            <p className="m-0 text-[13px] text-secondary">{step.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
