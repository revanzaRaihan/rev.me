import { memo, useRef } from 'react';
import { motion, useReducedMotion, useTransform } from 'framer-motion';
import footerShardAsset from '../assets/footer-shard.png';
import { ZineStar } from './ZineStar';
import { useElementScrollProgress } from '../lib/scroll';

interface FooterSectionProps {
  onOpenContact: () => void;
}

export const FooterSection = memo(function FooterSection({ onOpenContact }: FooterSectionProps) {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Cached-geometry progress (no per-scroll offsetTop reads).
  // NOTE: no CSS `contain` on the footer — layout/paint containment would create
  // a stacking context and re-order the overlapping stars vs. "Rev" / the grid.
  const scrollYProgress = useElementScrollProgress(footerRef, ['start end', 'end end']);

  const leftStarY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [44, -26],
  );
  const bottomRightStarY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [32, 0],
  );

  return (
    <footer id="contact" ref={footerRef} className="relative w-full bg-ink text-bg mt-8 sm:mt-12">
      {/* Left-side local dark horizon wedge overlapping the top-left edge of the #202020 footer */}
      <img
        src={footerShardAsset}
        alt=""
        aria-hidden="true"
        width={755}
        height={383}
        draggable={false}
        decoding="async"
        loading="lazy"
        className="pointer-events-none select-none absolute left-0 bottom-[calc(100%-6px)] w-[clamp(12rem,28vw,26rem)] h-auto z-10"
      />

      {/* Left-side local star decoration overlapping the diagonal horizon between light & dark sections */}
      <div className="pointer-events-none absolute top-0 left-0 -translate-x-[10%] -translate-y-[54%] w-[clamp(9.5rem,16vw,15.5rem)] z-20">
        <ZineStar variant={2} rotate={180} y={leftStarY} className="w-full" />
      </div>

      {/* Compact #202020 footer interior — tight vertical rhythm, all Worldstar typography */}
      <div className="relative overflow-hidden w-full flex flex-col justify-between pt-8 sm:pt-10 lg:pt-12">
        {/* Upper-right staggered CTA typography — 100% Worldstar (--font-heading) */}
        <div className="relative z-30 w-full px-6 sm:px-12 lg:px-20 xl:px-28 flex justify-end">
          <div className="flex flex-col items-start pr-2 sm:pr-8 lg:pr-14 font-heading">
            <p className="font-heading text-[clamp(1.35rem,2.2vw,2.15rem)] leading-[1.1] tracking-[-0.01em]">
              <span className="font-heading text-accent">lets get in </span>
              <span className="font-heading text-bg">touch!</span>
            </p>

            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { x: 5 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              onClick={onOpenContact}
              className="ml-10 sm:ml-16 lg:ml-20 mt-1 font-heading text-[clamp(1.2rem,1.95vw,1.9rem)] leading-[1.12] tracking-[-0.01em] text-bg hover:text-accent transition-colors cursor-pointer"
            >
              contact me!
            </motion.button>

            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { x: 5 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              onClick={onOpenContact}
              className="ml-20 sm:ml-32 lg:ml-40 mt-0.5 font-heading text-[clamp(1.2rem,1.95vw,1.9rem)] leading-[1.12] tracking-[-0.01em] text-bg hover:text-accent transition-colors cursor-pointer"
            >
              contact me!
            </motion.button>
          </div>
        </div>

        {/* Bottom-left oversized #438006 Worldstar display watermark 'Rev' — bigger & cropped on left/bottom edges */}
        <div className="relative z-20 mt-2 md:-mt-10 lg:-mt-16 flex items-end justify-between pointer-events-none select-none">
          <span
            aria-hidden="true"
            className="block font-heading text-accent text-[clamp(9.5rem,27vw,25.5rem)] leading-[0.74] tracking-[-0.035em] -translate-x-[5%] translate-y-[19%]"
          >
            Rev
          </span>
        </div>

        {/* Bottom-right existing local star decoration scaled cleanly for the compact footer */}
        <div className="pointer-events-none absolute bottom-0 right-0 translate-x-[3%] translate-y-[48%] w-[clamp(9.5rem,16vw,15.5rem)] z-20">
          <ZineStar variant={3} rotate={4} y={bottomRightStarY} className="w-full" />
        </div>
      </div>
    </footer>
  );
});
