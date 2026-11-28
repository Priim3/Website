import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function AboutSection() {
  const counterRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(counterRef, { once: true, amount: 0.4 });
  const targetYears: number = SITE_CONFIG.about.experienceHighlight.years;
  const [displayYears, setDisplayYears] = useState<number>(targetYears);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayYears(targetYears);
      return;
    }

    let frameId = 0;
    const durationMs = 750;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.max(1, Math.round(eased * targetYears));
      setDisplayYears(nextVal);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    setDisplayYears(1);
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, targetYears]);

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-semibold text-[#C27803]">About SunnyTech Hub</p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] text-balance sm:text-4xl"
            >
              {SITE_CONFIG.about.heading}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              {SITE_CONFIG.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Clean unboxed sectors served metadata with typographic separators */}
            <div className="mt-7 border-t border-slate-200 pt-5">
              <p className="text-xs font-semibold tracking-wide text-slate-500">
                Who We Serve Across Warri &amp; Delta State
              </p>
              <p className="mt-2 text-sm font-medium text-[#0B1F3A] leading-relaxed">
                {SITE_CONFIG.about.sectorsServed.map((sector, idx) => (
                  <span key={sector}>
                    {sector}
                    {idx < SITE_CONFIG.about.sectorsServed.length - 1 && (
                      <span aria-hidden="true" className="mx-2 text-[#F5A623]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </motion.div>

          {/* Single Factual Experience Highlight Column */}
          <motion.div
            ref={counterRef}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl bg-[#0B1F3A] p-7 text-white sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-6xl font-extrabold tracking-tight text-[#F5A623] tabular-nums sm:text-7xl">
                  {displayYears}
                  {SITE_CONFIG.about.experienceHighlight.suffix}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                {SITE_CONFIG.about.experienceHighlight.label}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {SITE_CONFIG.about.experienceHighlight.detail}
              </p>
            </div>

            <div className="mt-8 border-t border-white/15 pt-5">
              <div className="flex items-start gap-2.5 text-sm text-slate-200">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">{SITE_CONFIG.business.address}</p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    {SITE_CONFIG.business.serviceAreaSummary}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
