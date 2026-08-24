import { UserRound } from 'lucide-react';
import SectionLabel from './SectionLabel';
import { useReveal } from '../hooks/useReveal';

export default function About() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <div ref={reveal.ref} className={`rounded-[14px] border border-border bg-surface p-5 sm:p-7 ${reveal.className}`}>
      <SectionLabel icon={UserRound} className="mb-2.5">
        О себе
      </SectionLabel>
      <p className="m-0 text-[15px] text-body">
        Работаю с React, Next.js и TypeScript в продуктовой и заказной разработке, включая проекты для
        крупных брендов: Добро.РФ, «Больше, чем путешествие», Росгосстрах, Почта Банк. Есть опыт
        микрофронтендной архитектуры и BFF, мультиязычных продуктов, интеграции платежей и авторизации.
        Активно использую AI-инструменты в рабочем процессе как часть инженерной дисциплины.
      </p>
    </div>
  );
}
