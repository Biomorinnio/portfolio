import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 480);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('app:scroll-to-top'))}
      aria-label="Наверх страницы"
      title="Наверх"
      className={`focus-ring fixed bottom-6 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-accent shadow-lg transition-all duration-300 hover:border-accent-border hover:bg-accent-soft sm:right-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp size={18} />
    </button>
  );
}
