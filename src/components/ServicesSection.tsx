import { motion } from 'motion/react';
import { ArrowRight, Cctv, Check, Globe, Laptop, Store, Sun, Wifi } from 'lucide-react';
import { SITE_CONFIG, type ServiceItem } from '../config/siteConfig';

interface ServicesSectionProps {
  onSelectService: (serviceLabel: string) => void;
}

const SERVICE_ICONS = {
  wifi: Wifi,
  cctv: Cctv,
  laptop: Laptop,
  sun: Sun,
  globe: Globe,
  store: Store,
} as const;

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#F6F8FB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#C27803]">Our Services</p>
          <h2
            id="services-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] text-balance sm:text-4xl"
          >
            Connectivity, Security, Solar, ICT &amp; Digital Growth
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            From on-site engineering installations to websites, SEO, and local Google Business
            visibility, every service is built around measurable reliability.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SITE_CONFIG.services.map((service: ServiceItem, index: number) => {
            const Icon = SERVICE_ICONS[service.icon];
            const stepIndex = String(index + 1).padStart(2, '0');

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B1F3A]/30 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#0B1F3A] text-[#F5A623] transition-colors duration-150 group-hover:bg-[#132F55]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="font-display text-sm font-semibold text-slate-400 tabular-nums">
                      {stepIndex}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#0B1F3A]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C27803]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.shortLabel)}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0B1F3A] transition-colors duration-150 hover:text-[#C27803] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623] cursor-pointer"
                  >
                    <span>Request this service</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
