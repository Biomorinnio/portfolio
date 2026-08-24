import { Blocks, Code2, Layers, Palette, Server, Settings2, TestTube, Wrench, type LucideIcon } from 'lucide-react';
import SectionLabel from './SectionLabel';
import Tag from './Tag';

const GROUPS: { title: string; tags: string[]; icon: LucideIcon }[] = [
  { title: 'Core', tags: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'MobX', 'Zod', 'Socket.IO'], icon: Code2 },
  { title: 'Styling & UI', tags: ['Tailwind CSS', 'shadcn/ui', 'Styled Components'], icon: Palette },
  {
    title: 'Архитектура и паттерны',
    tags: [
      'BFF & API Gateway',
      'Микрофронтенды',
      'MV*',
      'ООП',
      'S.O.L.I.D.',
      'Порождающие паттерны',
      'Структурные паттерны',
    ],
    icon: Blocks,
  },
  { title: 'State management', tags: ['Redux Toolkit', 'RTK Query', 'MobX', 'Redux'], icon: Layers },
  { title: 'Testing & Docs', tags: ['Playwright', 'Jest', 'Cypress', 'Storybook'], icon: TestTube },
  { title: 'Tooling & DX', tags: ['ESLint', 'Prettier', 'OpenAPI'], icon: Settings2 },
  {
    title: 'Infra',
    tags: ['Docker', 'GitLab CI', 'Webpack', 'Vite', 'gulp', 'WordPress', 'Git', 'Linux', 'Code-splitting & Tree-shaking'],
    icon: Server,
  },
];

export default function Stack() {
  return (
    <div id="stack" className="rounded-[14px] border border-border bg-surface p-7">
      <SectionLabel icon={Wrench} className="mb-3.5">
        Стек
      </SectionLabel>
      {GROUPS.map((group) => (
        <div className="mb-4 last:mb-0" key={group.title}>
          <h4 className="mb-2 flex items-center gap-1.5 font-heading text-[13px] text-fg">
            <group.icon size={14} className="text-accent" />
            {group.title}
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {group.tags.map((tag) => (
              <Tag key={tag} label={tag} variant="muted" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
