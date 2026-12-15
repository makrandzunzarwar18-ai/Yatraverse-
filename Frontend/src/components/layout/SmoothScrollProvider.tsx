import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

interface SmoothScrollContextValue {
  lenis: Lenis | null;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; immediate?: boolean; duration?: number }
  ) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
  scrollTo: () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname, hash } = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  // Keep Admin Dashboard untouched (separate native scrolling)
  const isAdminRoute = pathname.startsWith('/admin');

  useEffect(() => {
    if (isAdminRoute) {
      return;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      syncTouch: false, // Preserve native mobile touch scrolling
      autoResize: true,
      prevent: (node) => {
        if (!node) return false;
        // Allow nested scrollable elements & modals to scroll naturally
        if (node.closest('[data-lenis-prevent]')) return true;
        const tag = node.tagName;
        if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
        return false;
      },
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    let active = true;
    const raf = (time: number) => {
      if (!active) return;
      lenis.raf(time);
      rafIdRef.current = requestAnimationFrame(raf);
    };
    rafIdRef.current = requestAnimationFrame(raf);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        active = false;
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = null;
        }
        lenis.destroy();
        lenisRef.current = null;
        setLenisInstance(null);
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      active = false;
      motionQuery.removeEventListener('change', handleMotionChange);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, [isAdminRoute]);

  // Handle route transitions & hash anchors cleanly
  useEffect(() => {
    if (isAdminRoute) return;

    const lenis = lenisRef.current;

    if (hash) {
      const targetEl = document.querySelector(hash) as HTMLElement | null;
      if (targetEl) {
        if (lenis) {
          lenis.scrollTo(targetEl, { offset: -88, duration: 1.1 });
        } else {
          targetEl.scrollIntoView({ behavior: 'auto' });
        }
        return;
      }
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
      const resizeTimer = window.setTimeout(() => {
        lenis.resize();
      }, 120);
      return () => window.clearTimeout(resizeTimer);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, isAdminRoute]);

  const scrollTo = (
    target: string | number | HTMLElement,
    options?: { offset?: number; immediate?: boolean; duration?: number }
  ) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, {
        offset: options?.offset ?? -88,
        immediate: options?.immediate ?? false,
        duration: options?.duration ?? 1.0,
      });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: options?.immediate ? 'auto' : 'smooth' });
    } else if (typeof target === 'string') {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
    } else {
      target.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ lenis: lenisInstance, scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
