import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Projects from './components/Projects';
import AiWorkflow from './components/AiWorkflow';
import Stack from './components/Stack';
import Contact from './components/Contact';
import OtherProjects from './components/OtherProjects';
import ContactCta from './components/ContactCta';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import BackToTop from './components/BackToTop';
import { useReveal } from './hooks/useReveal';

export default function App() {
  const sidebarReveal = useReveal<HTMLDivElement>();

  return (
    <div className="min-h-screen overflow-x-hidden bg-bg font-sans text-fg leading-relaxed transition-colors duration-300">
      <a
        href="#main-content"
        className="focus-ring sr-only rounded-lg bg-accent px-4 py-2 text-sm font-bold text-on-accent focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100]"
      >
        Перейти к содержимому
      </a>
      <SmoothScroll />
      <Header />

      <main id="main-content">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-5 px-4 py-6 pb-14 sm:px-6 sm:py-8 sm:pb-20 md:grid-cols-[2fr_1fr] md:px-10">
          <Hero />
          <Stats />

          <div className="flex flex-col gap-5">
            <About />
            <Projects />
            <AiWorkflow />
          </div>

          <div>
            <div ref={sidebarReveal.ref} className={`sticky top-5 flex flex-col gap-5 ${sidebarReveal.className}`}>
              <Stack />
              <Contact />
            </div>
          </div>

          <OtherProjects />
        </div>

        <ContactCta />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
