import { memo } from 'react';
import { Link } from 'react-router';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, getProjectCardSummary } from '../data/projects';
import { ViewportVideo } from './ViewportVideo';

export const ProjectsGrid = memo(function ProjectsGrid() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="works-grid"
      aria-label="Featured Works"
      className="relative z-20 w-full min-h-[100svh] px-6 sm:px-10 lg:px-14 xl:px-16 py-24 lg:py-32 flex flex-col justify-center"
    >
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-9 lg:gap-12 xl:gap-14">
        {PROJECTS.map((project, idx) => {
          const hasMedia = Boolean(project.previewVideo || project.coverImage);
          const isWideFeature =
            PROJECTS.length % 2 === 1 && idx === PROJECTS.length - 1;

          return (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.65,
                      delay: isWideFeature ? 0 : (idx % 2) * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className={`group w-full [contain:layout_style] ${
                isWideFeature ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-baseline justify-between gap-3 mb-3">
                <h3 className="font-body font-bold text-sm sm:text-base lg:text-lg tracking-[-0.01em] text-ink group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <span className="font-body text-xs sm:text-[13px] tracking-[0.02em] text-ink/60 shrink-0">
                  {project.category}
                </span>
              </div>

              <Link
                to={`/work/${project.slug}`}
                aria-label={`Inspect ${project.title} — ${project.category}`}
                className={`relative block ${
                  isWideFeature ? 'aspect-[4/3] md:aspect-[21/9]' : 'aspect-[4/3]'
                } w-full bg-ink rounded-none overflow-hidden transition-transform duration-300 ease-out group-hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4`}
              >
                {project.previewVideo ? (
                  <ViewportVideo
                    src={project.previewVideo}
                    poster={project.coverImage}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                ) : project.coverImage ? (
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    decoding="async"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                ) : null}

                {hasMedia && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-ink/20 group-hover:bg-ink/75 transition-colors duration-300"
                  />
                )}

                <div className="absolute inset-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div
                    className={`flex items-center justify-between transition-colors duration-300 ${
                      hasMedia
                        ? 'text-bg/85 group-hover:text-bg'
                        : 'text-bg/20 group-hover:text-bg/60'
                    }`}
                  >
                    <span className="font-body text-xs sm:text-sm font-bold tracking-[0.14em] uppercase">
                      {project.wireframeCode} / {project.year}
                    </span>
                    <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 text-accent transition-[opacity,translate] duration-300" />
                  </div>

                  <div className="mb-4 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-[opacity,translate] duration-300">
                    <p className="font-body text-sm lg:text-base text-bg/90 leading-relaxed line-clamp-3">
                      {getProjectCardSummary(project)}
                    </p>
                    <span className="inline-block mt-4 font-body text-xs font-bold uppercase tracking-[0.12em] text-accent">
                      Inspect Issue →
                    </span>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[68%] scale-x-[0.6765] group-hover:scale-x-100 h-3 sm:h-3.5 lg:h-4 bg-accent transition-transform duration-300"
                />
              </Link>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
});