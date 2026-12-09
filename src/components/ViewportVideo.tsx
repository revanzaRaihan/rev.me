import { useEffect, useRef } from 'react';

interface ViewportVideoProps {
  src: string;
  poster?: string;
  className?: string;
}

/**
 * Lightweight viewport-gated <video> preview:
 * - Never auto-downloads full video bytes upfront (`preload="metadata"`).
 * - Plays only while intersecting the viewport AND while the browser tab is visible.
 * - Immediately pauses off-screen, on tab switch, or under `prefers-reduced-motion`.
 */
export function ViewportVideo({ src, poster, className = '' }: ViewportVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    let inView = false;

    const syncPlayback = () => {
      if (inView && !document.hidden) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.15 },
    );

    observer.observe(video);
    document.addEventListener('visibilitychange', syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay={false}
      muted
      loop
      playsInline
      preload="metadata"
      className={className}
    />
  );
}
