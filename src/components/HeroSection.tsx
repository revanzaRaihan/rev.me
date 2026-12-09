import { useRef, useState, useEffect } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import heroPortraitAsset from '../assets/hero-portrait.webp';
import { useSmoothScroll } from './SmoothScrollProvider';
import { useElementScrollProgress } from '../lib/scroll';
import { useViewportActivity } from '../hooks/useViewportActivity';

interface HeroSectionProps {
  onOpenContact: () => void;
}

const CYCLE_WORDS = ['experience', 'feel', 'explore', 'share'] as const;

/**
 * Self-contained leaf: owns its own visibility + interval state, so cycling the
 * word never re-renders HeroSection. The interval is cleared whenever the word
 * leaves the viewport or when reduced motion is enabled.
 */
function FlickerWord() {
  const ref = useRef<HTMLSpanElement>(null);
  const active = useInView(ref, { margin: '100px 0px' });
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (!active || prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % CYCLE_WORDS.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, [active, prefersReducedMotion]);

  return (
    <span ref={ref} className="inline-grid align-baseline text-left">
      <span className="col-start-1 row-start-1 invisible" aria-hidden="true">
        experience
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={CYCLE_WORDS[wordIndex]}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: [0, 1, 0.2, 1, 0.55, 1], x: [0, -1, 1, 0] }
          }
          exit={{
            opacity: prefersReducedMotion ? 0 : [1, 0.25, 0],
            transition: { duration: prefersReducedMotion ? 0 : 0.14, ease: 'linear' },
          }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: 'linear' }}
          className="col-start-1 row-start-1 inline-block"
        >
          {CYCLE_WORDS[wordIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  // Dynamically manages `data-active="true|false"` so `.hero-parallax` holds a
  // GPU layer only while in view and releases VRAM once scrolled past.
  useViewportActivity(portraitRef);

  const scrollYProgress = useElementScrollProgress(sectionRef, ['start start', 'end start']);

  const portraitY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 32]);
  const portraitRotate = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -2.5],
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-20 w-full px-6 sm:px-10 lg:px-[7vw] pt-[5vw] pb-[1.5vw]"
    >
      <div className="w-full max-w-[1200px] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-center gap-8 lg:gap-[2.5vw]">
        <div className="inline-flex flex-col items-start max-w-full">
          <h1 className="font-heading text-ink text-[clamp(2.35rem,5.2vw,5.4rem)] leading-[0.94] tracking-[-0.03em] font-normal">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
                }
                className="block"
              >
                Turning your vision into
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.72, delay: 0.24, ease: [0.22, 1, 0.36, 1] }
                }
                className="block whitespace-nowrap"
              >
                something they can <FlickerWord />
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.65, delay: 0.4, ease: [0.22, 1, 0.36, 1] }
            }
            className="mt-5 sm:mt-6"
          >
            <button
              type="button"
              onClick={() => scrollTo('#works-grid', 0)}
              onContextMenu={(e) => {
                e.preventDefault();
                onOpenContact();
              }}
              className="group relative inline-flex items-stretch border-2 border-ink bg-ink cursor-pointer select-none overflow-hidden active:translate-y-[2px] transition-transform duration-100"
            >
              <span className="relative overflow-hidden px-6 sm:px-7 py-2.5 sm:py-3 flex items-center">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <span className="relative z-10 font-heading text-bg group-hover:text-ink text-[clamp(1.1rem,1.65vw,1.65rem)] leading-none tracking-[-0.01em] transition-colors duration-200">
                  explore works
                </span>
              </span>

              <span className="relative w-11 sm:w-12 border-l-2 border-ink bg-accent group-hover:bg-ink flex items-center justify-center overflow-hidden transition-colors duration-300">
                <ArrowDownRight className="w-5 h-5 text-ink stroke-[2.25] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-7 group-hover:translate-y-7" />
                <ArrowDownRight className="w-5 h-5 text-accent stroke-[2.25] absolute -translate-x-7 -translate-y-7 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
              </span>
            </button>
          </motion.div>
        </div>

        <motion.div
          ref={portraitRef}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }
          }
          style={{ y: portraitY, rotate: portraitRotate }}
          className="hero-parallax self-center shrink-0 lg:-ml-[1.5vw] lg:-mt-[2vw]"
        >
          <div className="relative w-[clamp(14rem,22vw,23rem)] select-none">
            <img
              src={heroPortraitAsset}
              alt="Cutout editorial portrait of Rev"
              width={793}
              height={798}
              draggable={false}
              decoding="async"
              loading="eager"
              fetchPriority="high"
              className="w-full h-auto block object-contain"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
