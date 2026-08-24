import { Mail, Send } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

export default function ContactCta() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <div id="contact" className="mx-auto max-w-[1240px] px-4 pb-10 sm:px-6 sm:pb-16 md:px-10">
      <div
        ref={reveal.ref}
        className={`flex flex-col items-center gap-5 rounded-[14px] border border-border bg-surface p-6 text-center sm:p-10 ${reveal.className}`}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
          <Send size={22} />
        </span>
        <div>
          <h2 className="font-heading text-2xl font-bold text-fg">Свяжитесь со мной</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-body">
            Открыт к новым проектам и предложениям — пишите в Telegram или на почту.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href="https://t.me/daniilKry"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex items-center justify-center gap-1.5 rounded-lg bg-accent px-6 py-[11px] text-center text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover"
          >
            <Send size={15} />
            Telegram: @daniilKry
          </a>
          <a
            href="mailto:dkrysanov04@gmail.com"
            className="focus-ring flex items-center justify-center gap-1.5 rounded-lg border border-border-button px-6 py-[11px] text-center text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <Mail size={15} />
            dkrysanov04@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}
