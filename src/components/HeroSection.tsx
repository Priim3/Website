import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative isolate overflow-hidden bg-[#0B1F3A] text-white"
    >
      {/* Background Photography with Zero-Broken-Image Fallback */}
      <div className="absolute inset-0 -z-20">
        {!imageError ? (
          <img
            src={SITE_CONFIG.hero.backgroundImage}
            alt={SITE_CONFIG.hero.backgroundAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#071529] via-[#0B1F3A] to-[#132F55]" />
        )}
      </div>

      {/* Measured Contrast Scrim for WCAG AA Legibility across all viewport sizes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071529]/95 via-[#0B1F3A]/85 to-[#0B1F3A]/60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071529]/80 via-transparent to-[#071529]/30"
      />

      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium tracking-wide text-[#F5A623]">
            {SITE_CONFIG.hero.eyebrow}
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.15rem,4.5vw,3.65rem)] font-bold leading-[1.12] tracking-tight text-white text-balance">
            {SITE_CONFIG.hero.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {SITE_CONFIG.hero.subheading}
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#F5A623] px-6 py-3 text-base font-semibold text-[#0B1F3A] whitespace-nowrap transition-colors duration-150 hover:bg-[#DC8F12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623] cursor-pointer"
            >
              <span>{SITE_CONFIG.hero.primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <a
              href={SITE_CONFIG.business.primaryCallHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur-xs whitespace-nowrap transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#F5A623]" aria-hidden="true" />
              <span>
                {SITE_CONFIG.hero.secondaryCtaLabel} · {SITE_CONFIG.business.phones[0].display}
              </span>
            </a>
          </div>

          <p className="mt-8 text-sm text-slate-300">
            {SITE_CONFIG.business.tagline}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
