import { useEffect, useRef, type RefObject } from 'react';

/**
 * Tracks whether an element is near the viewport WITHOUT triggering React
 * re-renders. Writes `data-active="true|false"` straight onto the element so
 * CSS can pause keyframe loops (`animation-play-state`) and drop `will-change`
 * layers off-screen, and returns a ref that JS loops can check cheaply.
 */
export function useViewportActivity(
  ref: RefObject<HTMLElement | null>,
  rootMargin = '20% 0px',
): RefObject<boolean> {
  const activeRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dataset.active = 'false';

    const io = new IntersectionObserver(
      ([entry]) => {
        activeRef.current = entry.isIntersecting;
        el.dataset.active = entry.isIntersecting ? 'true' : 'false';
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);

  return activeRef;
}

