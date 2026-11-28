import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { Logo } from './Logo';
import { SocialIcon } from './ContactSection';

export function Footer() {
  return (
    <footer className="bg-[#0B1F3A] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              aria-label={`${SITE_CONFIG.business.name} — Back to top`}
              className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623]"
            >
              <Logo variant="light" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.business.tagline}. Delivering dependable network, CCTV, ICT, and solar
              installations across Warri and Delta State, backed by over 7 years of industry
              experience.
            </p>

            <div className="mt-5 flex items-center gap-2">
              {SITE_CONFIG.business.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={`${SITE_CONFIG.business.name} on ${social.name}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:border-[#F5A623] hover:text-[#F5A623]"
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links (No Testimonials link) */}
          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-bold tracking-wide text-white">Quick Links</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors duration-150 hover:text-[#F5A623]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="transition-colors duration-150 hover:text-[#F5A623]">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-bold tracking-wide text-white">
              Contact Info
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]" aria-hidden="true" />
                <span>{SITE_CONFIG.business.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]" aria-hidden="true" />
                <div className="flex flex-col space-y-1">
                  {SITE_CONFIG.business.phones.map((phone) => (
                    <a
                      key={phone.telHref}
                      href={phone.telHref}
                      className="transition-colors hover:text-[#F5A623] tabular-nums"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.business.email}`}
                  className="break-all transition-colors hover:text-[#F5A623]"
                >
                  {SITE_CONFIG.business.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/12 pt-6 text-center text-xs text-slate-400 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>
            © {SITE_CONFIG.business.copyrightYear} {SITE_CONFIG.business.name}. All rights reserved.
          </p>
          <p className="mt-2 sm:mt-0">{SITE_CONFIG.business.address}</p>
        </div>
      </div>
    </footer>
  );
}
