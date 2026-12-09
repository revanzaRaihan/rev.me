import { useEffect, useRef } from 'react';
import { cancelFrame, frame } from 'framer-motion';
import { scrollY } from '../lib/scroll';

const CROSSHAIRS = [
  { x: 172, y: 260, delay: 0 },
  { x: 940, y: 180, delay: 0.7 },
  { x: 1285, y: 540, delay: 1.4 },
  { x: 172, y: 1320, delay: 0.4 },
  { x: 940, y: 1620, delay: 1.1 },
] as const;

const HERO_CURVE_1 = 'M -60 220 C 310 120, 620 490, 980 310 C 1220 190, 1340 40, 1510 120';
const HERO_CURVE_2 = 'M -40 520 C 260 660, 520 340, 860 560 C 1120 730, 1290 610, 1500 480';
const MID_CURVE = 'M -80 1240 C 280 1090, 690 1460, 1080 1220 C 1260 1110, 1380 1180, 1520 1310';
const LOWER_CURVE = 'M -50 1760 C 340 1920, 740 1560, 1140 1780 C 1320 1880, 1410 1720, 1510 1640';
const POLYLINE_PATH = 'M 80 1180 L 410 1360 L 760 1190 L 1190 1490 L 1480 1340';

const DASH_NONE: number[] = [];
const DASH_VERTICAL = [6, 12];
const DASH_HERO_1 = [110, 1800];
const DASH_HERO_2 = [90, 1900];
const DASH_MID = [75, 1850];
const DASH_LOWER = [10, 10];
const DASH_SLASH = [16, 14];
const DASH_ELLIPSE = [120, 1750];
const CROSS_OPACITY_KEYS = [0.22, 0.42, 0.14, 0.38, 0.22] as const;
const CROSS_ROTATE_KEYS = [0, 90, 90, 180] as const;
const DEG = Math.PI / 180;
const TAU = Math.PI * 2;
const partialDash = [0, 0];

const APP_START_TIME = typeof performance !== 'undefined' ? performance.now() : 0;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const mapRange = (v: number, inMin: number, inMax: number, outMin: number, outMax: number) => {
  const t = clamp((v - inMin) / (inMax - inMin), 0, 1);
  return outMin + (outMax - outMin) * t;
};

function easeOutQuintic(t: number) {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 4);
}

function easeInOutQuad(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function sampleKeyframes(values: readonly number[], progress: number) {
  const segments = values.length - 1;
  const scaled = clamp(progress, 0, 1) * segments;
  const idx = Math.min(segments - 1, Math.floor(scaled));
  const localT = easeInOutQuad(scaled - idx);
  return values[idx] + (values[idx + 1] - values[idx]) * localT;
}

function measureSvgPath(d: string, sampleCount = 0) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  el.setAttribute('d', d);
  const length = el.getTotalLength();
  const points: Array<{ x: number; y: number }> = [];

  if (sampleCount > 0 && length > 0) {
    for (let i = 0; i <= sampleCount; i++) {
      const pt = el.getPointAtLength((i / sampleCount) * length);
      points.push({ x: pt.x, y: pt.y });
    }
  }

  return { path: new Path2D(d), length, points };
}

type MeasuredPaths = {
  hero1: ReturnType<typeof measureSvgPath>;
  hero2: ReturnType<typeof measureSvgPath>;
  mid: ReturnType<typeof measureSvgPath>;
  lower: ReturnType<typeof measureSvgPath>;
  poly: ReturnType<typeof measureSvgPath>;
};

let cachedPaths: MeasuredPaths | null = null;

function getMeasuredPaths(): MeasuredPaths {
  if (!cachedPaths) {
    cachedPaths = {
      hero1: measureSvgPath(HERO_CURVE_1),
      hero2: measureSvgPath(HERO_CURVE_2),
      mid: measureSvgPath(MID_CURVE),
      lower: measureSvgPath(LOWER_CURVE, 48),
      poly: measureSvgPath(POLYLINE_PATH),
    };
  }
  return cachedPaths;
}

interface BackgroundLinesProps {
  forceTop?: boolean;
  paused?: boolean;
}

export function BackgroundLines({ forceTop = false, paused = false }: BackgroundLinesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const forceTopRef = useRef(forceTop);
  const pausedRef = useRef(paused);
  const controlsRef = useRef<{ measure: () => void; syncPlay: () => void } | null>(null);

  forceTopRef.current = forceTop;
  pausedRef.current = paused;

  useEffect(() => {
    controlsRef.current?.measure();
  }, [forceTop]);

  useEffect(() => {
    controlsRef.current?.syncPlay();
  }, [paused]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { hero1, hero2, mid, lower, poly } = getMeasuredPaths();

    const layout = {
      width: 0,
      height: 0,
      viewH: 0,
      topOffset: 0,
      docMaxScroll: 1,
      dpr: 1,
    };

    let dirty = true;
    let lastScroll = Number.NaN;

    const measure = () => {
      const rect = container.getBoundingClientRect();
      layout.width = rect.width;
      layout.height = rect.height;
      layout.viewH = window.innerHeight;
      layout.topOffset = forceTopRef.current ? 0 : rect.top + window.scrollY;
      layout.docMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      layout.dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      const nextW = Math.max(1, Math.round(layout.width * layout.dpr));
      const nextH = Math.max(1, Math.round(layout.viewH * layout.dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      dirty = true;
    };

    const drawPartialPath = (
      path: Path2D,
      totalLength: number,
      progress: number,
      strokeStyle: string,
      lineWidth: number,
    ) => {
      if (progress <= 0) return;
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'butt';
      if (progress >= 0.999) {
        ctx.setLineDash(DASH_NONE);
      } else {
        partialDash[0] = totalLength * progress;
        partialDash[1] = totalLength;
        ctx.setLineDash(partialDash);
      }
      ctx.lineDashOffset = 0;
      ctx.stroke(path);
    };

    const render = () => {
      if (pausedRef.current || document.hidden || layout.width === 0 || layout.height === 0) return;

      const now = performance.now();
      const currentScroll = forceTopRef.current ? 0 : scrollY.get();
      const scrollMoved = Math.abs(currentScroll - lastScroll) > 0.05;

      if (prefersReducedMotion && !dirty && !scrollMoved) {
        return;
      }

      dirty = false;
      lastScroll = currentScroll;

      const t = prefersReducedMotion ? 4 : (now - APP_START_TIME) / 1000;
      const scrollProgress = forceTopRef.current
        ? 0
        : clamp(currentScroll / layout.docMaxScroll, 0, 1);

      const canvasLocalTop = forceTopRef.current
        ? 0
        : clamp(
            currentScroll - layout.topOffset,
            0,
            Math.max(0, layout.height - layout.viewH),
          );

      const ySlow = mapRange(scrollProgress, 0, 1, 0, -90);
      const yFast = mapRange(scrollProgress, 0, 1, 0, 140);
      const midCurveDraw = mapRange(scrollProgress, 0.15, 0.65, 0.15, 1);
      const lowerCurveDraw = mapRange(scrollProgress, 0.4, 0.9, 0.1, 1);
      const polylineDraw = mapRange(scrollProgress, 0.2, 0.75, 0, 1);
      const ellipseRotateDeg = mapRange(scrollProgress, 0, 1, -11, 14);
      const slashShift = mapRange(scrollProgress, 0, 1, -40, 40);

      ctx.setTransform(layout.dpr, 0, 0, layout.dpr, 0, 0);
      ctx.clearRect(0, 0, layout.width, layout.viewH);

      // ================= LAYER 1 =================
      const l1Top = -0.04 * layout.height + ySlow - canvasLocalTop;
      const scaleX1 = layout.width / 1440;
      const scaleY1 = (layout.height * 1.08) / 2600;
      const l1MinY = (-l1Top - 40) / scaleY1;
      const l1MaxY = (layout.viewH - l1Top + 40) / scaleY1;

      ctx.save();
      ctx.translate(0, l1Top);
      ctx.scale(scaleX1, scaleY1);
      ctx.lineCap = 'butt';

      const vTop = clamp(l1MinY, 0, 2600);
      const vBot = clamp(l1MaxY, 0, 2600);
      if (vBot > vTop) {
        ctx.setLineDash(DASH_NONE);
        ctx.lineDashOffset = 0;
        ctx.strokeStyle = 'rgba(32, 32, 32, 0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(172, vTop);
        ctx.lineTo(172, vBot);
        ctx.moveTo(1285, vTop);
        ctx.lineTo(1285, vBot);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(32, 32, 32, 0.11)';
        ctx.setLineDash(DASH_VERTICAL);
        ctx.lineDashOffset = -((t % 6) / 6) * 72;
        ctx.beginPath();
        ctx.moveTo(940, vTop);
        ctx.lineTo(940, vBot);
        ctx.stroke();
      }

      if (l1MaxY >= 30 && l1MinY <= 500) {
        drawPartialPath(hero1.path, hero1.length, easeOutQuintic(t / 1.5), 'rgba(32, 32, 32, 0.15)', 1.25);
        ctx.strokeStyle = 'rgba(32, 32, 32, 0.45)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash(DASH_HERO_1);
        ctx.lineDashOffset = 1910 * (1 - (t % 7.5) / 7.5);
        ctx.stroke(hero1.path);
      }

      if (l1MaxY >= 330 && l1MinY <= 740) {
        const hero2Draw = t <= 0.2 ? 0 : easeOutQuintic((t - 0.2) / 1.8);
        drawPartialPath(hero2.path, hero2.length, hero2Draw, 'rgba(67, 128, 6, 0.22)', 1.25);
        ctx.strokeStyle = 'rgba(67, 128, 6, 0.7)';
        ctx.lineWidth = 1.75;
        ctx.setLineDash(DASH_HERO_2);
        ctx.lineDashOffset = 1990 * ((t % 9) / 9);
        ctx.stroke(hero2.path);
      }

      if (l1MaxY >= 1080 && l1MinY <= 1470) {
        drawPartialPath(mid.path, mid.length, midCurveDraw, 'rgba(32, 32, 32, 0.16)', 1.25);
        ctx.strokeStyle = 'rgba(67, 128, 6, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash(DASH_MID);
        ctx.lineDashOffset = 1925 * (1 - (t % 8.5) / 8.5);
        ctx.stroke(mid.path);
      }

      if (l1MaxY >= 1550 && l1MinY <= 1930 && lower.points.length > 1 && lowerCurveDraw > 0) {
        const exactEnd = lowerCurveDraw * (lower.points.length - 1);
        const lastIdx = Math.floor(exactEnd);
        const frac = exactEnd - lastIdx;

        ctx.strokeStyle = 'rgba(32, 32, 32, 0.15)';
        ctx.lineWidth = 1.1;
        ctx.setLineDash(DASH_LOWER);
        ctx.lineDashOffset = -((t % 5) / 5) * 80;
        ctx.beginPath();
        ctx.moveTo(lower.points[0].x, lower.points[0].y);
        for (let i = 1; i <= lastIdx; i++) {
          ctx.lineTo(lower.points[i].x, lower.points[i].y);
        }
        if (lastIdx < lower.points.length - 1 && frac > 0) {
          const p0 = lower.points[lastIdx];
          const p1 = lower.points[lastIdx + 1];
          ctx.lineTo(p0.x + (p1.x - p0.x) * frac, p0.y + (p1.y - p0.y) * frac);
        }
        ctx.stroke();
      }

      const showSlash1 = l1MaxY >= 580 && l1MinY <= 750;
      const showSlash2 = l1MaxY >= 1420 && l1MinY <= 1590;
      if (showSlash1 || showSlash2) {
        ctx.save();
        ctx.translate(slashShift, 0);

        if (showSlash1) {
          ctx.setLineDash(DASH_NONE);
          ctx.lineDashOffset = 0;
          ctx.strokeStyle = 'rgba(32, 32, 32, 0.14)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-120, 740);
          ctx.lineTo(1560, 590);
          ctx.stroke();
        }

        if (showSlash2) {
          ctx.strokeStyle = 'rgba(67, 128, 6, 0.26)';
          ctx.lineWidth = 1.15;
          ctx.setLineDash(DASH_SLASH);
          ctx.lineDashOffset = -((t % 8) / 8) * 120;
          ctx.beginPath();
          ctx.moveTo(-120, 1580);
          ctx.lineTo(1560, 1430);
          ctx.stroke();
        }

        ctx.restore();
      }

      ctx.restore();

      // ================= LAYER 2 =================
      const s2 = Math.max(layout.width / 1440, layout.height / 2600);
      const l2Top = yFast - canvasLocalTop;
      const l2MinY = (-l2Top - 50) / s2;
      const l2MaxY = (layout.viewH - l2Top + 50) / s2;

      ctx.save();
      ctx.translate((layout.width - 1440 * s2) / 2, l2Top);
      ctx.scale(s2, s2);

      if (l2MaxY >= -80 && l2MinY <= 760) {
        ctx.save();
        ctx.translate(820, 340);
        ctx.rotate(ellipseRotateDeg * DEG);

        ctx.setLineDash(DASH_NONE);
        ctx.lineDashOffset = 0;
        ctx.strokeStyle = 'rgba(32, 32, 32, 0.13)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, 420, 135, 0, 0, TAU);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(67, 128, 6, 0.45)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash(DASH_ELLIPSE);
        ctx.lineDashOffset = 1870 * (1 - (t % 10) / 10);
        ctx.beginPath();
        ctx.ellipse(0, 0, 420, 135, 0, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }

      if (l2MaxY >= 1170 && l2MinY <= 1500) {
        drawPartialPath(poly.path, poly.length, polylineDraw, 'rgba(32, 32, 32, 0.16)', 1.2);
      }

      ctx.setLineDash(DASH_NONE);
      ctx.lineDashOffset = 0;
      ctx.lineWidth = 1.15;
      ctx.strokeStyle = 'rgb(32, 32, 32)';

      for (let i = 0; i < CROSSHAIRS.length; i++) {
        const pt = CROSSHAIRS[i];
        if (pt.y + 12 < l2MinY || pt.y - 12 > l2MaxY) continue;
        const localTime = Math.max(0, t - pt.delay);

        ctx.save();
        ctx.globalAlpha = sampleKeyframes(CROSS_OPACITY_KEYS, (localTime % 3.4) / 3.4);
        ctx.translate(pt.x, pt.y);
        ctx.rotate(sampleKeyframes(CROSS_ROTATE_KEYS, (localTime % 14) / 14) * DEG);
        ctx.beginPath();
        ctx.moveTo(-8, 0);
        ctx.lineTo(8, 0);
        ctx.moveTo(0, -8);
        ctx.lineTo(0, 8);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    };

    let running = false;
    const start = () => {
      if (running || pausedRef.current || document.hidden) return;
      running = true;
      dirty = true;
      frame.render(render, true);
    };
    const stop = () => {
      if (!running) return;
      running = false;
      cancelFrame(render);
    };
    const syncPlay = () => (pausedRef.current || document.hidden ? stop() : start());

    controlsRef.current = { measure, syncPlay };

    measure();
    render();

    const ro = new ResizeObserver(measure);
    ro.observe(container);
    ro.observe(document.documentElement);
    window.addEventListener('resize', measure, { passive: true });
    document.addEventListener('visibilitychange', syncPlay);
    syncPlay();

    return () => {
      controlsRef.current = null;
      stop();
      document.removeEventListener('visibilitychange', syncPlay);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-0 [overflow:clip]"
    >
      <canvas ref={canvasRef} className="block w-full h-screen sticky top-0" />
    </div>
  );
}