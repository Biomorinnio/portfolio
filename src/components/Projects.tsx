import { Layers } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { useReveal } from '../hooks/useReveal';

const PROJECTS = [
  {
    imageId: 'proj-dobro',
    title: 'Добро.РФ — платформа волонтёрства',
    done: 'доработка «Обучения служением», ЛК ВУЗов, «Года защитника Отечества» (#МЫВМЕСТЕ), «Наставника РФ», техподдержки.',
    result: 'сервисы обновлены и стабильно работают в продакшене.',
    tags: ['React', 'Next.js', 'TypeScript'],
    link: 'https://dobro.ru/',
  },
  {
    imageId: 'proj-travel',
    title: '«Больше, чем путешествие»',
    done: 'ЛК с ролевым доступом, модальные окна, конкурсные и викторинные механики.',
    result: 'высокая интенсивность фичевой разработки на протяжении всего проекта.',
    tags: ['React', 'Next.js', 'TypeScript'],
    link: 'https://xn--80acgelictqpwoedf4meg1a6a.xn--p1ai/',
  },
  {
    imageId: 'proj-rgs',
    title: 'Росгосстрах — личный кабинет',
    done: 'реализовал фичу на микрофронтендной архитектуре с BFF.',
    result: 'встроено без изменения основного монолита ЛК.',
    tags: ['Микрофронтенды', 'BFF', 'TypeScript', 'REST API'],
    link: 'https://lk.rgs.ru/',
  },
  {
    imageId: 'proj-pochtabank',
    title: 'Почта Банк (нынешний ВТБ)',
    done: 'багфиксы, вёрстка e-mail рассылок, поддержка релизного цикла.',
    result: 'стабильная работа продакшена без критичных инцидентов.',
    tags: ['React', 'TypeScript', 'E-mail вёрстка'],
    link: 'https://www.vtb.ru/',
  },
];

export default function Projects() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <div
      ref={reveal.ref}
      id="projects"
      className={`rounded-[14px] border border-border bg-surface p-5 sm:p-7 ${reveal.className}`}
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
          <Layers size={18} />
        </span>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wide text-muted">Портфолио</div>
          <h2 className="font-heading text-lg font-bold text-fg">Избранные проекты</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.imageId} {...project} />
        ))}
      </div>
    </div>
  );
}
