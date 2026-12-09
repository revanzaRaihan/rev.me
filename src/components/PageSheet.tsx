import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useIsPresent, useReducedMotion } from 'framer-motion';
import { Navbar } from './Navbar';
import { BackgroundLines } from './BackgroundLines';

const SHEET_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SHEET_DURATION = 0.72;

interface PageSheetProps {
  children: ReactNode;
  animateEnter: boolean;
  isProject: boolean;
  exitCount: number;
  onOpenContact: () => void;
  onTransitionChange: (active: boolean) => void;
}

export function PageSheet({
  children,
  animateEnter,
  isProject,
  exitCount,
  onOpenContact,
  onTransitionChange,
}: PageSheetProps) {
  const isPresent = useIsPresent();
  const prefersReducedMotion = useReducedMotion();

  const shouldSheetEnter = animateEnter && !prefersReducedMotion;
  const [settled, setSettled] = useState(!shouldSheetEnter);
  const mountExitCountRef = useRef(exitCount);

  useEffect(() => {
    if (shouldSheetEnter) {
      onTransitionChange(true);
    }
  }, [shouldSheetEnter, onTransitionChange]);

  useEffect(() => {
    if (!settled && isPresent && exitCount > mountExitCountRef.current) {
      setSettled(true);
    }
  }, [exitCount, isPresent, settled]);

  const isRising = !settled && isPresent;
  const isExiting = !isPresent;

  return (
    <motion.div
      initial={shouldSheetEnter ? 'enter' : false}
      animate="animate"
      exit="exit"
      variants={{
        enter: { y: '100%' },
        animate: {
          y: 0,
          transition: shouldSheetEnter
            ? { duration: SHEET_DURATION, ease: SHEET_EASE }
            : { duration: 0 },
        },
        exit: {},
      }}
      className={
        isRising
          ? 'fixed inset-y-0 left-[6px] right-[6px] md:left-[10px] md:right-[10px] z-40 overflow-hidden bg-bg border-t-[6px] md:border-t-[10px] border-ink will-change-transform'
          : 'relative z-10'
      }
    >
      <motion.div
        aria-hidden="true"
        variants={{
          enter: { opacity: 0, display: 'none' },
          animate: { opacity: 0, display: 'none' },
          exit: (nextIsProject: boolean) =>
            nextIsProject && !prefersReducedMotion
              ? {
                  display: 'block',
                  opacity: 0.2,
                  transition: { duration: SHEET_DURATION + 0.04, ease: SHEET_EASE },
                }
              : {
                  display: 'none',
                  opacity: 0,
                  transition: { duration: 0 },
                },
        }}
        className="pointer-events-none fixed inset-y-0 left-[6px] right-[6px] md:left-[10px] md:right-[10px] z-30 bg-ink"
      />

      <div className="relative min-h-screen">
        <BackgroundLines forceTop={isRising} paused={isExiting} />
        <Navbar onOpenContact={onOpenContact} showTopStar={!isProject} />
        {children}
      </div>
    </motion.div>
  );
}