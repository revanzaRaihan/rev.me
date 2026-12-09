import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import { cancelFrame, frame, type FrameData } from 'framer-motion';
import { scrollY } from '../lib/scroll';

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  resetScroll: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  resetScroll: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

const expoOut = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

interface SmoothScrollProviderProps {
  children: ReactNode;
  locked?: boolean;
}

export function SmoothScrollProvider({ children, locked = false }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const instance = new Lenis({
      lerp: 0.065,
      wheelMultiplier: 0.8,
      smoothWheel: !prefersReducedMotion,
      syncTouch: false,
      touchMultiplier: 1.5,
      autoRaf: false,
    });

    lenisRef.current = instance;
    scrollY.set(instance.animatedScroll);

    const offScroll = instance.on('scroll', (l: Lenis) => {
      scrollY.set(l.animatedScroll);
    });

    const tick = (data: FrameData) => instance.raf(data.timestamp);
    frame.update(tick, true);

    return () => {
      cancelFrame(tick);
      offScroll();
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (locked) lenisRef.current.stop();
    else lenisRef.current.start();
  }, [locked]);

  const scrollTo = useCallback((target: string | number | HTMLElement, offset = 0) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset,
        duration: 1.4,
        easing: expoOut,
      });
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const resetScroll = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
    scrollY.set(0);
  }, []);

  const value = useMemo(() => ({ scrollTo, resetScroll }), [scrollTo, resetScroll]);

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}