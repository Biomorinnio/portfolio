import { FileText, Mail, Send } from 'lucide-react';
import SectionLabel from './SectionLabel';

export default function Contact() {
  return (
    <div className="rounded-[14px] border border-border bg-surface p-7">
      <SectionLabel icon={Send} className="mb-3.5">
        Контакты
      </SectionLabel>
      <div className="flex flex-col gap-2.5">
        <a
          href="https://t.me/daniilKry"
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring flex items-center justify-center gap-1.5 rounded-lg bg-accent px-[22px] py-[11px] text-center text-sm font-bold text-on-accent transition-colors hover:bg-accent-hover"
        >
          <Send size={15} />
          Telegram: @daniilKry
        </a>
        <a
          href="mailto:dkrysanov04@gmail.com"
          className="focus-ring flex items-center justify-center gap-1.5 rounded-lg border border-border-button px-[22px] py-[11px] text-center text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
        >
          <Mail size={15} />
          dkrysanov04@gmail.com
        </a>
        <div className="mt-1 grid grid-cols-2 gap-2.5">
          <a
            href="resume-ru.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex items-center justify-center gap-1.5 rounded-lg border border-border-button px-4 py-2.5 text-center text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <FileText size={15} />
            Резюме (RU)
          </a>
          <a
            href="resume-en.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex items-center justify-center gap-1.5 rounded-lg border border-border-button px-4 py-2.5 text-center text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <FileText size={15} />
            Резюме (EN)
          </a>
        </div>
      </div>
    </div>
  );
}
