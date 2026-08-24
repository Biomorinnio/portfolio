import type { LucideIcon } from 'lucide-react';

interface SectionLabelProps {
  icon: LucideIcon;
  children: string;
  className?: string;
}

export default function SectionLabel({ icon: Icon, children, className }: SectionLabelProps) {
  return (
    <div
      className={`flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-muted ${className ?? ''}`}
    >
      <Icon size={13} />
      {children}
    </div>
  );
}
