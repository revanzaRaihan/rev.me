import { memo, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { motion, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectMedia } from '../data/projects';
import { FooterSection } from '../components/FooterSection';
import { ZineStar } from '../components/ZineStar';
import { ViewportVideo } from '../components/ViewportVideo';
import { useElementScrollProgress } from '../lib/scroll';

interface ProjectDetailProps {
  onOpenContact: () => void;
}

const FIGURE_LABELS = [
  'FIG. 01 / OVERVIEW',
  'FIG. 02 / SYSTEM',
  'FIG. 03 / DETAIL',
  'FIG. 04 / SPECIMEN',
] as const;

const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ProjectDetail = memo(function ProjectDetail({ onOpenContact }: ProjectDetailProps) {
  const { slug } = useParams<{ slug: string }>();
  const galleryRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const scrollYProgress = useElementScrollProgress(galleryRef, ['start end', 'end start']);
  const rightStarY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [28, -28],
  );

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[projectIndex];

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const others = PROJECTS.filter((p) => p.slug !== project.slug);
  const relatedProjects = Array.from({ length: 3 }, (_, i) => others[i % others.length] ?? project);
  const gallery = project.gallery ?? [];
  const hasPrimaryVideo = Boolean(project.primaryVideo);
  const isExternalLiveUrl = Boolean(project.liveUrl && /^https?:\/\//i.test(project.liveUrl));

  const renderLiveSiteLink = (compact = false) => {
    if (!project.liveUrl) return null;

    return (
      <a
        href={isExternalLiveUrl ? project.liveUrl : '#live-site'}
        target={isExternalLiveUrl ? '_blank' : undefined}
        rel={isExternalLiveUrl ? 'noreferrer' : undefined}
        onClick={
          isExternalLiveUrl
            ? undefined
            : (e) => {
                e.preventDefault();
              }
        }
        title={
          isExternalLiveUrl
            ? `Open ${project.title} live site`
            : 'Replace liveUrl in src/data/projects.ts with your live Vercel link'
        }
        className={`border-2 border-ink bg-bg text-ink font-body font-bold text-xs uppercase tracking-[0.12em] ${
          compact ? 'px-3.5 py-2' : 'px-4 py-2.5'
        } hover:bg-accent hover:text-bg transition-colors duration-150 inline-flex items-center gap-1.5 cursor-pointer`}
      >
        Live Site
        <ArrowUpRight className="w-3.5 h-3.5" />
      </a>
    );
  };

  const renderMediaSlot = (slot: number, priority: boolean) => {
    const media: ProjectMedia | undefined = gallery[slot];
    // When a full-width primary video sits above the bento grid, all 4 bento screenshots
    // sit below the fold and lazy-load; otherwise Row 1 above-the-fold loads eagerly.
    const shouldEagerLoad = priority && !hasPrimaryVideo;

    return (
      <motion.figure
        key={slot}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.55, delay: (slot % 2) * 0.08, ease: REVEAL_EASE }
        }
        className="group relative w-full h-[clamp(15rem,32vw,29rem)] border-2 border-ink bg-ink overflow-hidden [contain:layout_paint]"
      >
        {media ? (
          <>
            {media.type === 'video' ? (
              <ViewportVideo
                src={media.src}
                poster={media.poster}
                className="w-full h-full object-cover block"
              />
            ) : (
              <img
                src={media.src}
                alt={`${project.title} — ${media.caption}`}
                decoding="async"
                loading={shouldEagerLoad ? 'eager' : 'lazy'}
                fetchPriority={shouldEagerLoad ? 'high' : 'auto'}
                className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            )}
            <figcaption className="pointer-events-none absolute left-3 bottom-3 max-w-[calc(100%-1.5rem)] bg-ink/90 border border-bg/15 px-2.5 py-1 font-body text-[10px] sm:text-[11px] font-bold tracking-[0.1em] text-bg/95 uppercase">
              {media.caption}
            </figcaption>
          </>
        ) : (
          <div className="w-full h-full p-5 sm:p-7 flex flex-col justify-between">
            <span className="font-body text-[11px] font-bold tracking-[0.14em] text-bg/35 uppercase">
              {FIGURE_LABELS[slot]}
            </span>
            {slot === 0 && (
              <span className="font-heading text-accent text-4xl sm:text-6xl leading-none self-end">
                {project.wireframeCode}
              </span>
            )}
            {slot === 3 && (
              <span className="font-body text-xs text-bg/45 max-w-[240px] self-end text-right">
                {project.metrics}
              </span>
            )}
          </div>
        )}

        {slot < 2 && (
          <span aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-12 bg-accent" />
        )}
      </motion.figure>
    );
  };

  return (
    <main className="relative w-full">
      <section className="relative z-20 w-full px-6 sm:px-10 lg:px-14 xl:px-16 pt-4 sm:pt-8 pb-24 sm:pb-32 lg:pb-40">
        {/* Top Utility Strip */}
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-ink/20">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-body font-bold text-[11px] sm:text-xs uppercase tracking-[0.14em] text-ink/70 hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Index
          </Link>
          <span className="font-body font-bold text-[11px] sm:text-xs uppercase tracking-[0.14em] text-ink/55">
            {project.wireframeCode} · ISSUE {project.index} · {project.year}
          </span>
        </div>

        {/* Masthead Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 mb-5 sm:mb-6">
          <div>
            <h1 className="font-heading text-ink text-[clamp(2.2rem,5.2vw,4.8rem)] leading-[0.92] tracking-[-0.025em] font-normal">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="mt-2 font-body text-xs sm:text-sm font-semibold tracking-[0.02em] text-ink/65">
                {project.subtitle}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center md:justify-end gap-3 md:pb-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-heading text-ink text-[clamp(0.95rem,1.4vw,1.3rem)] leading-none tracking-[-0.01em]">
              <span className="text-accent">{project.category}</span>
              {project.deliverables.slice(0, 2).map((tag) => (
                <span key={tag} className="text-ink/75">
                  / {tag}
                </span>
              ))}
            </div>
            {renderLiveSiteLink(true)}
          </div>
        </div>

        {/* Editorial Brief & Metadata Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-5 sm:py-6 mb-6 sm:mb-8 border-y border-ink/20">
          <div className="lg:col-span-7">
            <p className="font-body text-sm sm:text-base lg:text-[17px] text-ink/85 leading-relaxed max-w-2xl">
              {project.summary}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-4 lg:border-l lg:border-ink/20 lg:pl-8 font-body">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-ink/50 mb-1">
                Role
              </span>
              <span className="text-xs sm:text-sm font-semibold text-ink">{project.role}</span>
            </div>

            <div>
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-ink/50 mb-1">
                Year
              </span>
              <span className="text-xs sm:text-sm font-semibold text-ink">{project.year}</span>
            </div>

            {project.stack && project.stack.length > 0 && (
              <div className="col-span-2">
                <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-ink/50 mb-1.5">
                  Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-ink/35 bg-bg px-2 py-0.5 text-[11px] font-semibold text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="col-span-2">
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-ink/50 mb-1">
                Notes
              </span>
              <span className="text-xs sm:text-sm text-ink/80 leading-relaxed block">
                {project.metrics}
              </span>
            </div>
          </div>
        </div>

        {/* Optional Primary Full-Width Walkthrough Showcase (ViewportVideo) */}
        {project.primaryVideo && (
          <motion.figure
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.6, ease: REVEAL_EASE }
            }
            className="relative z-20 w-full mb-4 sm:mb-5 lg:mb-6 border-2 border-ink bg-ink overflow-hidden [contain:layout_paint]"
          >
            <ViewportVideo
              src={project.primaryVideo.src}
              poster={project.primaryVideo.poster}
              className="w-full aspect-video object-cover block"
            />
            <figcaption className="border-t-2 border-ink bg-ink px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2.5 font-body text-[11px] sm:text-xs font-semibold tracking-[0.04em] text-bg/90">
                <span aria-hidden="true" className="inline-block w-2 h-2 bg-accent shrink-0" />
                {project.primaryVideo.caption}
              </span>
              <span className="hidden sm:inline-block font-body text-[10px] font-bold uppercase tracking-[0.14em] text-bg/45 shrink-0">
                LIVE WALKTHROUGH
              </span>
            </figcaption>
          </motion.figure>
        )}

        {/* Asymmetric 2x2 Bento Documentation Gallery + Overlapping Right Star */}
        <div ref={galleryRef} className="relative">
          <div className="relative z-20 w-full space-y-3 sm:space-y-4 lg:space-y-5">
            {/* Row 1: Wide 7/5 split on desktop, stacked on mobile */}
            <div className="grid grid-cols-1 md:grid-cols-[7fr_5fr] gap-3 sm:gap-4 lg:gap-5">
              {renderMediaSlot(0, true)}
              {renderMediaSlot(1, true)}
            </div>

            {/* Row 2: Reverse 5/7 split on desktop, stacked on mobile */}
            <div className="grid grid-cols-1 md:grid-cols-[5fr_7fr] gap-3 sm:gap-4 lg:gap-5">
              {renderMediaSlot(2, false)}
              {renderMediaSlot(3, false)}
            </div>
          </div>

          <div className="pointer-events-none absolute right-0 top-[46%] translate-x-[18%] -translate-y-1/2 w-[clamp(9rem,21vw,21rem)] z-30">
            <ZineStar variant={1} rotate={-14} y={rightStarY} className="w-full" />
          </div>
        </div>

        {/* Bottom Editorial Row */}
        <div className="relative z-20 mt-10 sm:mt-14 pt-6 border-t border-ink/20 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-end">
          <div className="md:col-span-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              {project.deliverables.map((item) => (
                <span
                  key={item}
                  className="border border-ink px-2.5 py-1 font-body text-[11px] font-bold uppercase tracking-[0.08em] text-ink"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenContact}
                className="bg-accent text-bg font-body font-bold text-xs uppercase tracking-[0.12em] px-5 py-2.5 border-2 border-ink shadow-[4px_4px_0px_#202020] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#202020] transition-transform duration-150 cursor-pointer inline-flex items-center gap-2"
              >
                Request Full Case Deck
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {renderLiveSiteLink(false)}
            </div>
          </div>

          <div className="md:col-span-7">
            <p className="text-right font-heading text-ink text-[clamp(1.1rem,1.8vw,1.65rem)] leading-none tracking-[-0.01em] mb-3">
              you might like!
            </p>

            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {relatedProjects.map((item, idx) => (
                <Link
                  key={`${item.id}-${idx}`}
                  to={`/work/${item.slug}`}
                  aria-label={item.title}
                  className="group relative block aspect-[16/10] w-full border border-ink bg-ink overflow-hidden [contain:layout_paint] transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                >
                  {item.coverImage && (
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      decoding="async"
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-45 transition-opacity duration-200"
                    />
                  )}
                  <div className="absolute inset-0 p-2.5 sm:p-3 flex flex-col justify-between">
                    <span className="font-body text-[10px] font-bold tracking-[0.12em] text-bg/50 group-hover:text-accent transition-colors uppercase">
                      {item.wireframeCode}
                    </span>
                    <span className="font-body font-bold text-[11px] sm:text-xs text-bg truncate opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-[opacity,translate] duration-200">
                      {item.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 inset-x-0 h-1 bg-accent scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FooterSection onOpenContact={onOpenContact} />
    </main>
  );
});
