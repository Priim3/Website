import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Image as ImageIcon, X } from 'lucide-react';
import {
  SITE_CONFIG,
  type GalleryCategory,
  type GalleryProject,
} from '../config/siteConfig';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return SITE_CONFIG.galleryProjects;
    }
    return SITE_CONFIG.galleryProjects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const activeProject: GalleryProject | null =
    lightboxIndex !== null ? filteredProjects[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredProjects.length) % filteredProjects.length,
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredProjects.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredProjects.length) % filteredProjects.length,
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredProjects.length,
    );
  };

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#C27803]">Projects &amp; Gallery</p>
            <h2
              id="gallery-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] text-balance sm:text-4xl"
            >
              Standards of Work Across Every Installation
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Explore sample installations across networking, CCTV security, solar power, and office
              ICT. Tap any project to inspect it up close.
            </p>
          </div>

          {/* Interactive Service Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by service category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#F6F8FB] p-1 border border-slate-200 self-start md:self-auto"
          >
            {SITE_CONFIG.galleryCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`min-h-10 rounded-md px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623] cursor-pointer ${
                    isActive
                      ? 'bg-[#0B1F3A] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.figure
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-200 hover:border-[#0B1F3A]/35"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Inspect project: ${project.title}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623] cursor-pointer"
              >
                {!failedImages[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(project.id)}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] to-[#132F55] p-6 text-center text-white">
                    <ImageIcon className="h-10 w-10 text-[#F5A623]" aria-hidden="true" />
                    <span className="mt-3 font-display text-base font-semibold">
                      {project.title}
                    </span>
                  </div>
                )}

                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F3A]/85 text-white opacity-90 backdrop-blur-xs transition-opacity duration-150 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <figcaption className="p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="font-semibold text-[#C27803]">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.location}</span>
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B1F3A]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.summary}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeProject && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071529]/90 p-4 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-6">
              <div className="min-w-0 pr-4">
                <p className="truncate text-xs font-medium text-slate-500">
                  <span className="font-semibold text-[#C27803]">{activeProject.category}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{activeProject.location}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span className="tabular-nums">
                    {lightboxIndex + 1} / {filteredProjects.length}
                  </span>
                </p>
                <h3 className="truncate font-display text-base font-bold text-[#0B1F3A] sm:text-lg">
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close project lightbox"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-[#F5A623] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex max-h-[68vh] items-center justify-center bg-[#071529]">
              {!failedImages[activeProject.id] ? (
                <img
                  src={activeProject.image}
                  alt={activeProject.alt}
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed(activeProject.id)}
                  className="max-h-[68vh] w-full object-contain"
                />
              ) : (
                <div className="flex h-72 w-full flex-col items-center justify-center p-8 text-center text-white">
                  <ImageIcon className="h-12 w-12 text-[#F5A623]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold">{activeProject.title}</p>
                </div>
              )}

              {filteredProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0B1F3A] shadow-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#F5A623] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0B1F3A] shadow-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#F5A623] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-4 py-4 sm:px-6">
              <p className="text-sm leading-relaxed text-slate-600">{activeProject.summary}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
