import { ArrowUpRight, GraduationCap, Layers, Server } from 'lucide-react';
import ImagePlaceholder from './ImagePlaceholder';
import SectionLabel from './SectionLabel';
import Tag from './Tag';
import { useReveal } from '../hooks/useReveal';

const OTHER_PROJECTS = [
  { id: 'proj-yandex-crowd', title: 'Yandex_crowd — Клуб 4х коней', link: 'https://biomorinnio.github.io/Yandex/' },
  { id: 'proj-nf', title: 'NF — Норма строительства', link: 'https://nfstroy.ru/' },
  { id: 'proj-homeliga', title: 'Homeliga — Агентство недвижимости', link: 'https://biomorinnio.github.io/homeliga/' },
  { id: 'proj-xdubai', title: 'x-dubai — Обмен валюты в Дубае', link: 'https://biomorinnio.github.io/x-dubai/' },
  { id: 'proj-itstudio', title: 'IT Studio — Культура DEVOPS', link: 'https://biomorinnio.github.io/ITstudio/dist/index-en.html' },
  { id: 'proj-3dsolutions', title: '3d-solutions — КИМ и сканеры', link: 'https://biomorinnio.github.io/3d-solutions/' },
];

const SKYBOOKER = {
  id: 'proj-skybooker',
  title: 'SkyBooker — информационная система авиакомпании',
  description: 'Дипломный проект: система бронирования авиабилетов с самописной JWT-аутентификацией.',
  backend: ['PHP 8.1+', 'PDO', 'bcrypt', 'HMAC-SHA256 (JWT)', 'MySQL 8.0'],
  frontend: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Lucide icons', 'next-themes'],
  link: 'https://github.com/Biomorinnio/sky_booker/tree/main',
};

export default function OtherProjects() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <div ref={reveal.ref} className={`flex flex-col gap-4 md:col-span-2 ${reveal.className}`}>
      <SectionLabel icon={Layers}>Ещё проекты</SectionLabel>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <a
          href={SKYBOOKER.link}
          target="_blank"
          rel="noreferrer"
          className="focus-ring group flex flex-col gap-3 rounded-xl border border-accent-border bg-accent-soft p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_-12px_color-mix(in_oklch,var(--color-accent)_45%,transparent)] sm:col-span-2 lg:col-span-3"
          data-image-id={SKYBOOKER.id}
        >
          <div className="flex flex-col gap-4 sm:flex-row">
            <ImagePlaceholder
              shape="rounded"
              caption={`Скриншот проекта «${SKYBOOKER.title}»`}
              imageId={SKYBOOKER.id}
              className="h-[140px] w-full flex-shrink-0 transition-transform duration-200 group-hover:scale-[1.03] sm:w-[220px]"
            />
            <div className="flex-1">
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-accent-hover">
                <GraduationCap size={13} />
                Дипломный проект
              </div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="m-0 min-w-0 font-heading text-[15px] font-semibold text-fg transition-colors group-hover:text-accent">
                  {SKYBOOKER.title}
                </h3>
                <span className="flex flex-shrink-0 items-center gap-0.5 text-xs text-accent transition-transform duration-200 group-hover:translate-x-1">
                  Подробнее
                  <ArrowUpRight size={13} />
                </span>
              </div>
              <p className="my-2 text-[13px] text-body-2">{SKYBOOKER.description}</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-fg">
                    <Server size={13} className="text-accent" />
                    Backend
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {SKYBOOKER.backend.map((tag) => (
                      <Tag key={tag} label={tag} variant="muted" />
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-fg">
                    <Layers size={13} className="text-accent" />
                    Frontend
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {SKYBOOKER.frontend.map((tag) => (
                      <Tag key={tag} label={tag} variant="muted" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </a>

        {OTHER_PROJECTS.map((project) => (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="focus-ring group flex flex-col gap-2.5 rounded-xl border border-border bg-surface p-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-accent-border hover:shadow-[0_12px_28px_-12px_color-mix(in_oklch,var(--color-accent)_45%,transparent)]"
            key={project.id}
            data-image-id={project.id}
          >
            <ImagePlaceholder
              shape="rounded"
              caption={`Скриншот проекта «${project.title}»`}
              imageId={project.id}
              className="h-[140px] w-full transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <div className="flex items-center justify-between gap-2">
              <span className="min-w-0 font-heading text-[13px] font-semibold text-fg transition-colors group-hover:text-accent">
                {project.title}
              </span>
              <ArrowUpRight
                size={16}
                className="flex-shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-1"
              />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
