import { CheckCircle2, TrendingUp } from 'lucide-react';
import ImagePlaceholder from './ImagePlaceholder';
import Tag from './Tag';

interface ProjectCardProps {
  imageId: string;
  title: string;
  done: string;
  result: string;
  tags: string[];
  link: string;
}

export default function ProjectCard({ imageId, title, done, result, tags, link }: ProjectCardProps) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className="focus-ring group flex flex-col gap-5 rounded-[14px] border border-border bg-surface p-3 transition-all duration-200 hover:-translate-y-1 hover:border-accent-border hover:shadow-[0_12px_28px_-12px_color-mix(in_oklch,var(--color-accent)_45%,transparent)]"
      data-image-id={imageId}
    >
      <ImagePlaceholder
        shape="rounded"
        caption={`Скриншот проекта «${title}»`}
        imageId={imageId}
        className="aspect-video w-full transition-transform duration-200 group-hover:scale-[1.02]"
      />
      <div>
        <h3 className="m-0 mb-2 font-heading text-[17px] text-fg transition-colors group-hover:text-accent">
          {title}
        </h3>
        <div className="mb-2.5 flex flex-col gap-1 text-sm text-body-2">
          <div className="flex items-start gap-1.5">
            <CheckCircle2 className="mt-0.5 flex-shrink-0 text-accent" size={14} />
            <span>
              <b className="font-medium text-accent">Сделал:</b> {done}
            </span>
          </div>
          <div className="flex items-start gap-1.5">
            <TrendingUp className="mt-0.5 flex-shrink-0 text-accent" size={14} />
            <span>
              <b className="font-medium text-accent">Результат:</b> {result}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Tag key={tag} label={tag} variant="accent" />
          ))}
        </div>
      </div>
    </a>
  );
}
