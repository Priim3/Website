import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { Logo } from './Logo';

interface NavbarProps {
  onRequestQuote: () => void;
}

export function Navbar({ onRequestQuote }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleQuoteClick = () => {
    setMobileMenuOpen(false);
    onRequestQuote();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs'
          : 'bg-white border-b border-slate-200/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623]"
          aria-label={`${SITE_CONFIG.business.name} — Back to top`}
        >
          <Logo variant="dark" />
        </a>

        {/* Zone 2: Single-line Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {SITE_CONFIG.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0B1F3A] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#F5A623] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A623]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action & Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleQuoteClick}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#F5A623] px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DC8F12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] cursor-pointer"
          >
            Get a Free Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0B1F3A] transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {SITE_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0B1F3A]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={handleQuoteClick}
              className="flex min-h-12 w-full items-center justify-center rounded-lg bg-[#F5A623] px-5 py-3 text-base font-semibold text-[#0B1F3A] transition-colors hover:bg-[#DC8F12] cursor-pointer"
            >
              Get a Free Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
