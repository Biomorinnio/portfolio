import { Building2, Clock, Languages, ListChecks, type LucideIcon } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const STATS: { value: string; label: string; icon: LucideIcon }[] = [
  { value: '3,5+', label: 'года коммерческой разработки', icon: Clock },
  { value: '4', label: 'крупных бренда в портфолио', icon: Building2 },
  { value: '65+', label: 'компетенций в грейдовой системе', icon: ListChecks },
  { value: 'B2', label: 'английский язык', icon: Languages },
];

export default function Stats() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <div ref={reveal.ref} className={`grid grid-cols-2 gap-4 md:col-span-2 md:grid-cols-4 ${reveal.className}`}>
      {STATS.map((stat) => (
        <div
          className="flex flex-col items-center gap-1.5 rounded-xl border border-border bg-surface p-5 text-center"
          key={stat.label}
        >
          <div className="flex items-center gap-2">
            <stat.icon className="text-accent" size={20} />
            <div className="font-heading text-[28px] font-extrabold text-accent">{stat.value}</div>
          </div>
          <div className="text-[13px] text-muted">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
