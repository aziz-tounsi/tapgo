import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useLanguage } from './i18n/LanguageContext';
import { SvgFilters } from './components/SvgFilters';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DeliveryBanner } from './components/DeliveryBanner';
import { ProductsCatalog } from './components/ProductsCatalog';
import { ClientWorkGallery } from './components/ClientWorkGallery';
import { ManifestoAndReel } from './components/ManifestoAndReel';
import { ServicesStack } from './components/ServicesStack';
import { BaseOperations } from './components/BaseOperations';
import { Footer } from './components/Footer';
import { InteractiveSimModal } from './components/InteractiveSimModal';
import { ProjectBriefDrawer } from './components/ProjectBriefDrawer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const { lang } = useLanguage();
  const [preloaderMounted, setPreloaderMounted] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const [simOpen, setSimOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [orderState, setOrderState] = useState<{
    open: boolean;
    productId: string;
    preset: string;
  }>({
    open: false,
    productId: 'google-stand',
    preset: '',
  });
  const lenisRef = useRef<Lenis | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const anyOverlayOpen = simOpen || orderState.open || lightboxOpen;

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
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

  // Lock background scrolling completely whenever a subpage modal/drawer/lightbox is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (anyOverlayOpen) {
      lenis?.stop();
      document.documentElement.classList.add('is-scroll-locked');
      document.body.classList.add('is-scroll-locked');
    } else {
      document.documentElement.classList.remove('is-scroll-locked');
      document.body.classList.remove('is-scroll-locked');
      lenis?.start();
    }
    return () => {
      document.documentElement.classList.remove('is-scroll-locked');
      document.body.classList.remove('is-scroll-locked');
      lenis?.start();
    };
  }, [anyOverlayOpen]);

  useEffect(() => {
    if (!heroReady || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal="split"]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="bounce-card"]').forEach((el, idx) => {
        gsap.fromTo(
          el,
          { y: 32, scale: 0.94, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.72,
            delay: (idx % 4) * 0.05,
            ease: 'back.out(1.45)',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="service-word"]').forEach((el, idx) => {
        gsap.fromTo(
          el,
          { rotateX: 40, y: 30, opacity: 0, transformOrigin: '50% 100%' },
          {
            rotateX: 0,
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: idx * 0.04,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, [heroReady]);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 60);
    return () => window.clearTimeout(id);
  }, [lang]);

  const openOrder = (productId = 'google-stand', preset = '') => {
    setOrderState({ open: true, productId, preset });
  };

  const scrollTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.1 });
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

      <Navbar onOpenOrder={openOrder} />

      <main className="main-flow">
        <Hero ready={heroReady} onOpenOrder={openOrder} />
        <DeliveryBanner />
        <ProductsCatalog onOrderProduct={openOrder} />
        <ClientWorkGallery
          onOrderSimilar={openOrder}
          onLightboxChange={setLightboxOpen}
        />
        <ManifestoAndReel onOpenSim={() => setSimOpen(true)} />
        <ServicesStack onOpenBrief={openOrder} />
        <BaseOperations />
        <Footer onOpenBrief={openOrder} onScrollTop={scrollTop} />
      </main>

      <InteractiveSimModal
        open={simOpen}
        onClose={() => setSimOpen(false)}
        onOpenBrief={openOrder}
      />

      <ProjectBriefDrawer
        open={orderState.open}
        initialProductId={orderState.productId}
        initialPreset={orderState.preset}
        onClose={() => setOrderState((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}

export default App;
