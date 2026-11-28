import { motion } from 'motion/react';
import { SITE_CONFIG } from '../config/siteConfig';

export function HowWeWorkSection() {
  return (
    <section
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="bg-[#0B1F3A] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-[#F5A623]">How We Work</p>
          <h2
            id="how-we-work-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
          >
            A Clear, Reliable 4-Step Delivery Process
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            From your first enquiry to final handover, every project follows a transparent workflow
            so you always know what comes next.
          </p>
        </div>

        <ol className="relative mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.processSteps.map((step, index) => (
            <motion.li
              key={step.stepNumber}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: index * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative flex flex-col rounded-xl border border-white/12 bg-white/[0.04] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-extrabold text-[#F5A623] tabular-nums">
                  {step.stepNumber}
                </span>
                {index < SITE_CONFIG.processSteps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 bg-white/15 ml-4 lg:block"
                  />
                )}
              </div>

              <h3 className="mt-4 font-display text-lg font-bold tracking-wide text-white">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
