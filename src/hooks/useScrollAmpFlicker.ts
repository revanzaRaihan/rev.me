import { useEffect, type RefObject } from 'react';
import { useMotionValue, useReducedMotion, type MotionValue } from 'framer-motion';
import { scrollY } from '../lib/scroll';

interface ScrollAmpFlickerOptions {
  /** Phase offset so elements flicker with distinct analog character */
  seed?: number;
  /** Intensity multiplier (1 = standard, 1.35 = heavy headline tube surge) */
  intensity?: number;
  /** When provided, all work is skipped while this is false (element off-screen) */
  activeRef?: RefObject<boolean>;
}

interface ScrollAmpFlickerResult {
  /** Brownout & carrier sputter — bind strictly to `opacity` */
  opacity: MotionValue<number>;
  /** Micro-buzz translate offsets — bind strictly to `x` / `y` (`translate3d`) */
  jitterX: MotionValue<number>;
  jitterY: MotionValue<number>;
}

const SETTLE_MS = 110;

/**
 * Organic analog amplifier / fluorescent tube flicker driven by scroll.
 *
 * Strictly GPU-composited (`opacity` + `translate3d` only — zero CSS filters).
 * Subscribes to the shared Lenis-driven `scrollY` with zero DOM reads and zero
 * React state updates, and skips work completely when the target is off-screen.
 */
export function useScrollAmpFlicker({
  seed = 1,
  intensity = 1,
  activeRef,
}: ScrollAmpFlickerOptions = {}): ScrollAmpFlickerResult {
  const prefersReducedMotion = useReducedMotion();

  const opacity = useMotionValue(1);
  const jitterX = useMotionValue(0);
  const jitterY = useMotionValue(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let prev = scrollY.get();
    let lastChange = 0;
    let settleTimer: number | null = null;

    const settle = () => {
      const remaining = SETTLE_MS - (performance.now() - lastChange);
      if (remaining > 4) {
        settleTimer = window.setTimeout(settle, remaining);
        return;
      }
      settleTimer = null;
      opacity.set(1);
      jitterX.set(0);
      jitterY.set(0);
    };

    const unsubscribe = scrollY.on('change', (latest) => {
      const delta = Math.abs(latest - prev);
      prev = latest;
      if (delta < 0.15) return;
      if (activeRef && !activeRef.current) return;

      lastChange = performance.now();
      if (settleTimer === null) settleTimer = window.setTimeout(settle, SETTLE_MS);

      const energy = Math.min(1, (delta / 18) * intensity);

      // Non-harmonic composite waveform keyed off scroll position for analog sputter
      const p = latest * 0.29 + seed * 19.7;
      const wave = Math.sin(p * 1.7) * Math.cos(p * 3.9 + seed) * Math.sin(p * 7.3 - seed * 0.5);

      if (wave < -0.28) {
        opacity.set(Math.max(0.32, 1 - (0.48 + Math.abs(wave) * 0.35) * energy));
        jitterX.set(Math.sin(p * 11) * 1.6 * energy);
        jitterY.set(Math.cos(p * 9) * 0.9 * energy);
      } else if (wave > 0.24) {
        opacity.set(1);
        jitterX.set(Math.cos(p * 13) * 1.1 * energy);
        jitterY.set(0);
      } else {
        opacity.set(Math.max(0.86, 1 - 0.1 * energy));
        jitterX.set(0);
        jitterY.set(0);
      }
    });

    return () => {
      unsubscribe();
      if (settleTimer !== null) window.clearTimeout(settleTimer);
    };
  }, [prefersReducedMotion, seed, intensity, activeRef, opacity, jitterX, jitterY]);

  return { opacity, jitterX, jitterY };
}
