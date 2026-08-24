import { ArrowRight, Send, Sparkles } from 'lucide-react';
import ImagePlaceholder from './ImagePlaceholder';
import { useReveal } from '../hooks/useReveal';

export default function Hero() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <div
      ref={reveal.ref}
      className={`flex flex-col items-center gap-6 rounded-[14px] border border-border bg-surface p-5 text-center sm:p-8 md:col-span-2 md:flex-row md:items-center md:gap-7 md:text-left ${reveal.className}`}
    >
      <ImagePlaceholder
        shape="circle"
        caption="Даниил Крысанов"
        imageId="avatar"
        priority
        className="h-[100px] w-[100px] flex-shrink-0"
      />
      <div className="min-w-0 flex-1 md:min-w-[260px]">
        <div className="mb-2 flex items-center justify-center gap-1.5 font-mono text-xs uppercase tracking-wide text-accent md:justify-start">
          <Sparkles size={14} className="hidden flex-shrink-0 sm:block" />
          Frontend-разработчик — React / Next.js / TypeScript
        </div>
        <h1 className="mb-2.5 font-heading text-[28px] font-extrabold text-fg sm:text-[34px]">Даниил Крысанов</h1>
        <p className="m-0 max-w-[620px] text-base text-tertiary">
          3,5+ года коммерческой разработки, в том числе и для крупных брендов: Добро.РФ, Росгосстрах, Почта Банк. Опыт
          микрофронтендов, BFF и мультиязычных продуктов.
        </p>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-border-soft bg-bg px-3 py-1.5 text-xs text-body-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Открыт к новым проектам
        </div>
      </div>
      <div className="flex w-full flex-shrink-0 flex-col gap-2.5 sm:w-auto">
        <a
          href="#projects"
          className="focus-ring flex items-center justify-center gap-1.5 rounded-lg bg-accent px-[22px] py-[11px] text-center text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover"
        >
          Проекты
          <ArrowRight size={15} />
        </a>
        <a
          href="https://t.me/daniilKry"
          target="_blank"
          rel="noreferrer"
          className="focus-ring flex items-center justify-center gap-1.5 rounded-lg border border-border-button px-[22px] py-[11px] text-center text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
        >
          <Send size={15} />
          Telegram
        </a>
      </div>
    </div>
  );
}
