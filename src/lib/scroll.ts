import { useLayoutEffect, type RefObject } from 'react';
import { motionValue, useMotionValue, useTransform, type MotionValue } from 'framer-motion';

/**
 * Single source of truth for vertical scroll position.
 *
 * Written once per frame by Lenis (inside Framer Motion's shared frame loop),
 * so every parallax transform updates in the SAME frame as the scroll itself,
 * with zero DOM reads.
 */
export const scrollY: MotionValue<number> = motionValue(
  typeof window !== 'undefined' ? window.scrollY : 0,
);

type Edge = 'start' | 'end';
export type ScrollOffset = [`${Edge} ${Edge}`, `${Edge} ${Edge}`];

interface Geometry {
  top: number;
  height: number;
  viewH: number;
}

const resolveEdge = (edge: `${Edge} ${Edge}`, g: Geometry) => {
  const [elementEdge, viewportEdge] = edge.split(' ') as [Edge, Edge];
  const elementPos = elementEdge === 'start' ? g.top : g.top + g.height;
  return viewportEdge === 'start' ? elementPos : elementPos - g.viewH;
};

/**
 * Computes untransformed document offsetTop (immune to ancestor PageSheet
 * entrance transforms). Called ONLY on mount / ResizeObserver, never on scroll.
 */
function getDocumentOffsetTop(el: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

/**
 * Drop-in replacement for `useScroll({ target, offset }).scrollYProgress`.
 *
 * Element geometry is measured ONLY when layout changes (ResizeObserver on the
 * element + document, and window resize), never inside the scroll / RAF path.
 */
export function useElementScrollProgress(
  ref: RefObject<HTMLElement | null>,
  offset: ScrollOffset,
): MotionValue<number> {
  const layoutVersion = useMotionValue(0);
  const geometry = useMotionValue<Geometry>({ top: 0, height: 0, viewH: 1 });

  const [startEdge, endEdge] = offset;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => {
      geometry.set({
        top: getDocumentOffsetTop(el),
        height: el.offsetHeight,
        viewH: window.innerHeight,
      });
      layoutVersion.set(layoutVersion.get() + 1);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(document.documentElement);
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [ref, geometry, layoutVersion]);

  return useTransform([scrollY, layoutVersion], ([y]: number[]) => {
    const g = geometry.get();
    const start = resolveEdge(startEdge, g);
    const end = resolveEdge(endEdge, g);
    const span = end - start;
    if (span <= 0) return 0;
    return Math.min(1, Math.max(0, (y - start) / span));
  });
}
