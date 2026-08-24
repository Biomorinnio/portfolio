import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';

const MIN_THUMB_HEIGHT = 32;

export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [thumb, setThumb] = useState({ top: 0, height: MIN_THUMB_HEIGHT });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1,
      anchors: { offset: -20 },
    });
    lenisRef.current = lenis;

    function updateThumb() {
      const doc = document.documentElement;
      const trackHeight = trackRef.current?.clientHeight ?? window.innerHeight;
      const scrollableHeight = doc.scrollHeight - doc.clientHeight;
      const thumbHeight = Math.max((doc.clientHeight / doc.scrollHeight) * trackHeight, MIN_THUMB_HEIGHT);
      const maxTop = trackHeight - thumbHeight;
      const progress = scrollableHeight > 0 ? doc.scrollTop / scrollableHeight : 0;
      setThumb({ top: progress * maxTop, height: thumbHeight });
    }

    lenis.on('scroll', updateThumb);

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    updateThumb();
    window.addEventListener('resize', updateThumb);

    function scrollToTop() {
      lenis.scrollTo(0);
    }
    window.addEventListener('app:scroll-to-top', scrollToTop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateThumb);
      window.removeEventListener('app:scroll-to-top', scrollToTop);
      lenis.destroy();
    };
  }, []);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    const doc = document.documentElement;
    const scrollableHeight = doc.scrollHeight - doc.clientHeight;
    lenisRef.current?.scrollTo(ratio * scrollableHeight, { immediate: true });
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  }

  return (
    <div
      ref={trackRef}
      className="pointer-events-none fixed top-3 bottom-3 right-[5px] z-50 w-[6px]"
      aria-hidden="true"
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{ height: thumb.height, transform: `translateY(${thumb.top}px)` }}
        className="pointer-events-auto w-full touch-none cursor-pointer rounded-full bg-accent/45 transition-colors hover:bg-accent/75"
      />
    </div>
  );
}
