import { SITE_CONFIG } from '../config/siteConfig';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * SunnyTech Hub brand mark combining a rising sun with signal/WiFi arcs
 * alongside the clean single-line wordmark.
 */
export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill={isLight ? 'rgba(255,255,255,0.12)' : '#0B1F3A'}
        />
        {/* Outer WiFi / signal arc */}
        <path
          d="M8.5 16.5C11.2 13.8 14.45 12.5 18 12.5C21.55 12.5 24.8 13.8 27.5 16.5"
          stroke="#F5A623"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Inner WiFi / signal arc */}
        <path
          d="M12.2 20.1C13.85 18.5 15.8 17.7 18 17.7C20.2 17.7 22.15 18.5 23.8 20.1"
          stroke={isLight ? '#FFFFFF' : '#F8FAFC'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Rising sun core */}
        <circle cx="18" cy="24.6" r="3.4" fill="#F5A623" />
        {/* Horizon line */}
        <path
          d="M10.5 27.6H25.5"
          stroke={isLight ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.35)'}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      <span
        className={`font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 ${
          isLight ? 'text-white' : 'text-[#0B1F3A]'
        }`}
      >
        {SITE_CONFIG.business.name}
      </span>
    </span>
  );
}
