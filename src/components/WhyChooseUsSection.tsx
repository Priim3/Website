import { motion } from 'motion/react';
import { Award, Headphones, ShieldCheck, Wallet, Wrench, Zap } from 'lucide-react';
import { SITE_CONFIG, type WhyChooseUsItem } from '../config/siteConfig';

const FEATURE_ICONS = {
  award: Award,
  shield: ShieldCheck,
  wrench: Wrench,
  wallet: Wallet,
  zap: Zap,
  headphones: Headphones,
} as const;

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#C27803]">Why Choose Us</p>
          <h2
            id="why-choose-us-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] text-balance sm:text-4xl"
          >
            Built on Honest Advice, Clean Workmanship &amp; Local Support
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            We treat every home, office, church, and school project with the technical care needed
            to keep your systems running smoothly year-round.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {SITE_CONFIG.whyChooseUs.map((item: WhyChooseUsItem, index: number) => {
            const Icon = FEATURE_ICONS[item.icon];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-t border-slate-200 pt-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5A623]/15 text-[#0B1F3A]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1F3A]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
