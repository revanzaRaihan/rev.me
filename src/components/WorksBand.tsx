import { useRef } from 'react';
import { useInView, useReducedMotion, useTransform } from 'framer-motion';
import { Sparkle } from 'lucide-react';
import bandShardAsset from '../assets/band-shard.png';
import { ZineStar } from './ZineStar';
import { useElementScrollProgress } from '../lib/scroll';

const HEADING_TEXT = 'Best Of My Works';

const FLICKER_PATTERNS = ['works-reveal-a', 'works-reveal-b', 'works-reveal-c'] as const;

// Precomputed once at module load — no per-render allocation or string building.
const LETTER_CONFIGS = Array.from(HEADING_TEXT).map((char, index) => {
  const duration = 0.38 + ((index * 0.13) % 0.22);
  const delay = 0.04 + ((index * 0.19) % 0.56);
  return {
    char,
    revealStyle: {
      animationName: FLICKER_PATTERNS[(index * 7 + 2) % FLICKER_PATTERNS.length],
      animationDuration: `${duration.toFixed(2)}s`,
      animationDelay: `${delay.toFixed(2)}s`,
      animationIterationCount: 1,
      animationTimingFunction: 'linear',
      animationFillMode: 'both',
    } as const,
  };
});

const SUBLINE_REVEAL_STYLE = {
  animationName: 'works-reveal-a',
  animationDuration: '0.42s',
  animationDelay: '0.45s',
  animationIterationCount: 1,
  animationTimingFunction: 'linear',
  animationFillMode: 'both',
} as const;

const HIDDEN_STYLE = { opacity: 0 } as const;

export function WorksBand() {
  const bandRef = useRef<HTMLElement>(null);
  // One-shot: the reveal plays once, then the letters are plain static text
  // (CSS animations end → no compositor layers retained).
  const isInView = useInView(bandRef, { once: true, amount: 0.25 });

  const prefersReducedMotion = useReducedMotion();
  const scrollYProgress = useElementScrollProgress(bandRef, ['start end', 'end start']);
  const starY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [10, -10]);

  return (
    <section
      id="works"
      ref={bandRef}
      className="relative z-30 w-full py-[15vw] overflow-x-clip select-none"
    >
      {/* Layer 1 (z-10): Black jagged shard behind the bottom-right of the ribbon */}
      <img
        src={bandShardAsset}
        alt=""
        aria-hidden="true"
        width={968}
        height={513}
        draggable={false}
        decoding="async"
        loading="lazy"
        className="pointer-events-none select-none absolute right-0 top-[calc(50%+1.4vw)] w-[41vw] h-auto z-10"
      />

      {/* Layer 2 (z-20): Tilted #202020 ribbon + full-width heading sitting BEHIND the star */}
      <div className="relative z-20 w-[114vw] -ml-[7vw] bg-ink -rotate-[5.4deg] pt-[2.2vw] pb-[3vw]">
        <div className="relative w-[100vw] mx-auto pl-[2.5vw]">
          <h2
            aria-label={HEADING_TEXT}
            className="font-heading text-accent text-[17.4vw] leading-[0.82] tracking-[-0.025em] font-normal whitespace-nowrap"
          >
            {LETTER_CONFIGS.map((item, index) =>
              item.char === ' ' ? (
                <span key={index} aria-hidden="true">
                  {' '}
                </span>
              ) : (
                <span
                  key={index}
                  aria-hidden="true"
                  className="works-reveal"
                  style={isInView ? item.revealStyle : HIDDEN_STYLE}
                >
                  {item.char}
                </span>
              ),
            )}
          </h2>

          <div
            style={isInView ? SUBLINE_REVEAL_STYLE : HIDDEN_STYLE}
            className="works-reveal pointer-events-none absolute inset-x-0 bottom-[-0.4vw] h-[2vw]"
          >
            <Sparkle className="absolute left-[37.5%] top-1/2 -translate-y-1/2 w-[0.85vw] h-[0.85vw] min-w-[7px] min-h-[7px] fill-bg text-bg" />
            <span className="absolute left-[46.2%] top-1/2 -translate-y-1/2 font-heading text-[clamp(0.55rem,1.05vw,1.25rem)] tracking-[0.01em] text-bg whitespace-nowrap">
              to show you
            </span>
            <Sparkle className="absolute left-[63.5%] top-1/2 -translate-y-1/2 w-[0.85vw] h-[0.85vw] min-w-[7px] min-h-[7px] fill-bg text-bg" />
          </div>
        </div>
      </div>

      {/* Layer 3 (z-30): Star strictly ON TOP, slicing from the top of "o" straight across "rks" */}
      <div className="pointer-events-none absolute right-[-0.5vw] top-1/2 -translate-y-[60%] w-[31.5vw] z-30">
        <ZineStar variant={1} rotate={0} y={starY} className="w-full" />
      </div>
    </section>
  );
}