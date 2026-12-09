import { useRef, type CSSProperties } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import zineStarAsset from '../assets/zine-star.png';
import { useScrollAmpFlicker } from '../hooks/useScrollAmpFlicker';
import { useViewportActivity } from '../hooks/useViewportActivity';

interface ZineStarProps {
  className?: string;
  imgClassName?: string;
  rotate?: number;
  y?: MotionValue<number>;
  scrollRotate?: MotionValue<number>;
  variant?: 0 | 1 | 2 | 3;
  priority?: boolean;
  alt?: string;
}

const FLICKER_TIMING = [
  { duration: 5.8, delay: 0.15 },
  { duration: 6.7, delay: 1.1 },
  { duration: 5.1, delay: 2.05 },
  { duration: 7.3, delay: 0.65 },
] as const;

const STAR_W = 599;
const STAR_H = 1024;

export function ZineStar({
  className = '',
  imgClassName = '',
  rotate = 0,
  y,
  scrollRotate,
  variant = 0,
  priority = false,
  alt = '',
}: ZineStarProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const activeRef = useViewportActivity(rootRef);
  const prefersReducedMotion = useReducedMotion();

  const flicker = useScrollAmpFlicker({ seed: variant + 1, intensity: 1.05, activeRef });

  const zero = useMotionValue(0);
  const parallaxY = !y || prefersReducedMotion ? zero : y;
  const combinedY = useTransform([parallaxY, flicker.jitterY], ([a, b]: number[]) => a + b);

  const timing = FLICKER_TIMING[variant];
  const cssVars = {
    '--amp-duration': `${timing.duration}s`,
    '--amp-delay': `${timing.delay}s`,
  } as CSSProperties;

  return (
    <motion.div
      ref={rootRef}
      aria-hidden={alt === '' ? true : undefined}
      style={{
        x: flicker.jitterX,
        y: combinedY,
        rotate: scrollRotate ?? rotate,
        opacity: flicker.opacity,
        ...cssVars,
      }}
      className={`zine-star pointer-events-none select-none ${className}`}
    >
      <div
        className={`zine-idle zine-idle-${variant} relative w-full`}
        style={scrollRotate ? { transform: `rotate(${rotate}deg)` } : undefined}
      >
        <img
          src={zineStarAsset}
          width={STAR_W}
          height={STAR_H}
          draggable={false}
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          alt={alt}
          className={`w-full h-auto block select-none ${imgClassName}`}
        />
      </div>
    </motion.div>
  );
}