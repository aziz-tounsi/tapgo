import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { SvgFilters } from './components/SvgFilters';
import { Preloader } from './components/Preloader';
import { Hero } from './components/Hero';
import { ManifestoAndReel } from './components/ManifestoAndReel';
import { FocusAndScope } from './components/FocusAndScope';
import { SolutionSlabs } from './components/SolutionSlabs';
import { ServicesStack } from './components/ServicesStack';
import { BaseOperations } from './components/BaseOperations';
import { Footer } from './components/Footer';
import { InteractiveSimModal } from './components/InteractiveSimModal';
import { ProjectBriefDrawer } from './components/ProjectBriefDrawer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [preloaderMounted, setPreloaderMounted] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const [simOpen, setSimOpen] = useState(false);
  const [briefState, setBriefState] = useState<{ open: boolean; preset: string }>({
    open: false,
    preset: '',
  });
  const lenisRef = useRef<Lenis | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!heroReady || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Reveal editorial blocks
      gsap.utils.toArray<HTMLElement>('[data-reveal="split"]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Reveal giant Funky Bird titles in showcase slabs
      gsap.utils.toArray<HTMLElement>('[data-reveal="slab-title"]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 55, opacity: 0, skewY: 2 },
          {
            y: 0,
            opacity: 1,
            skewY: 0,
            duration: 0.9,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      // 3D perspective tilt-up reveal for giant /04 Services Stack words
      gsap.utils.toArray<HTMLElement>('[data-reveal="service-word"]').forEach((el, idx) => {
        gsap.fromTo(
          el,
          { rotateX: 55, y: 40, opacity: 0, transformOrigin: '50% 100%' },
          {
            rotateX: 0,
            y: 0,
            opacity: 1,
            duration: 0.78,
            delay: idx * 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // Subtle parallax + horizontal slit drift inside full-bleed slabs
      gsap.utils.toArray<HTMLElement>('.slab').forEach((slab) => {
        const bottomHalf = slab.querySelector('.slab__media-half--bottom');
        if (bottomHalf) {
          gsap.fromTo(
            bottomHalf,
            { xPercent: -1.4 },
            {
              xPercent: 1.4,
              ease: 'none',
              scrollTrigger: {
                trigger: slab,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, [heroReady]);

  const openBrief = (preset = 'GENERAL B2B BUILD') => {
    setBriefState({ open: true, preset });
  };

  const scrollTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.3 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div ref={rootRef} className="app-shell">
      <SvgFilters />
      {preloaderMounted && (
        <Preloader
          onRevealStart={() => setHeroReady(true)}
          onDone={() => setPreloaderMounted(false)}
        />
      )}

      <main className="main-flow">
        <Hero ready={heroReady} onOpenBrief={openBrief} />
        <ManifestoAndReel onOpenSim={() => setSimOpen(true)} />
        <FocusAndScope />
        <SolutionSlabs onOpenBrief={openBrief} />
        <ServicesStack onOpenBrief={openBrief} />
        <BaseOperations />
        <Footer onOpenBrief={openBrief} onScrollTop={scrollTop} />
      </main>

      <InteractiveSimModal
        open={simOpen}
        onClose={() => setSimOpen(false)}
        onOpenBrief={openBrief}
      />

      <ProjectBriefDrawer
        open={briefState.open}
        initialScope={briefState.preset}
        onClose={() => setBriefState((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}

export default App;
