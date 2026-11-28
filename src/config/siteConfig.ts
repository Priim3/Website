/**
 * =============================================================================
 * SUNNYTECH HUB — CENTRALIZED SITE CONFIGURATION
 * =============================================================================
 * Edit all business contact details, copy, services, gallery projects, and FAQs
 * from this single file without touching layout components.
 * =============================================================================
 */

export type ServiceId = 'network' | 'cctv' | 'ict' | 'solar' | 'web-seo' | 'gmb';

export type GalleryCategory = 'All' | 'Network' | 'CCTV' | 'Solar' | 'ICT';

export interface PhoneContact {
  display: string;
  telHref: string;
}

export interface ServiceItem {
  id: ServiceId;
  title: string;
  shortLabel: string;
  description: string;
  deliverables: string[];
  icon: 'wifi' | 'cctv' | 'laptop' | 'sun' | 'globe' | 'store';
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  icon: 'award' | 'shield' | 'wrench' | 'wallet' | 'zap' | 'headphones';
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  summary: string;
  image: string;
  alt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLink {
  name: 'Facebook' | 'Instagram' | 'LinkedIn' | 'X';
  href: string;
  handle: string;
}

export const SITE_CONFIG = {
  // ---------------------------------------------------------------------------
  // 1. BUSINESS DETAILS & CONTACT CHANNELS
  // ---------------------------------------------------------------------------
  business: {
    name: 'SunnyTech Hub',
    tagline: 'Powering Connectivity, Security & Energy Solutions',
    address: 'Warri, Delta State, Nigeria',
    serviceAreaSummary: 'Serving Warri, Effurun, Udu, Ughelli, Asaba & across Delta State',
    mapQuery: 'Warri, Delta State, Nigeria',
    email: 'sunnyazuma@gmail.com',
    phones: [
      { display: '0903 431 2399', telHref: 'tel:+2349034312399' },
      { display: '0902 490 2978', telHref: 'tel:+2349024902978' },
    ] as PhoneContact[],
    primaryCallHref: 'tel:+2349034312399',
    whatsappNumber: '2349034312399',
    whatsappPrefillMessage: "Hello SunnyTech Hub, I'd like to make an enquiry.",
    businessHours: 'Mon – Sat: 8:00 AM – 6:00 PM',
    copyrightYear: 2026,
    /**
     * Replace "#" with your real social media profile URLs when ready.
     */
    socials: [
      { name: 'Facebook', href: '#contact', handle: 'SunnyTech Hub' },
      { name: 'Instagram', href: '#contact', handle: '@sunnytechhub' },
      { name: 'LinkedIn', href: '#contact', handle: 'SunnyTech Hub' },
      { name: 'X', href: '#contact', handle: '@sunnytechhub' },
    ] as SocialLink[],
  },

  // ---------------------------------------------------------------------------
  // 2. NAVIGATION LINKS (Used by Sticky Navbar & Footer Quick Links)
  // ---------------------------------------------------------------------------
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Why Choose Us', href: '#why-choose-us' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ],

  // ---------------------------------------------------------------------------
  // 3. HERO SECTION
  // ---------------------------------------------------------------------------
  hero: {
    eyebrow: 'Warri, Delta State · Connectivity · Security · Clean Power',
    headline: 'Reliable Network, CCTV, ICT & Solar Solutions in Warri',
    subheading:
      'Professional installation, clean engineering, and practical ICT consultancy backed by over 7 years of hands-on experience for homes, businesses, schools, churches, and organizations.',
    primaryCtaLabel: 'Get a Free Quote',
    secondaryCtaLabel: 'Call Now',
    backgroundImage: '/src/assets/images/hero_sunnytech_hub_1795707989776.jpg',
    backgroundAlt:
      'Commercial rooftop solar array paired with wireless network link and surveillance hardware at sunset',
  },

  // ---------------------------------------------------------------------------
  // 4. ABOUT US & FACTUAL EXPERIENCE HIGHLIGHT
  // ---------------------------------------------------------------------------
  about: {
    heading: 'Dependable Technology Engineering Built for Everyday Reliability',
    paragraphs: [
      'SunnyTech Hub is a Warri, Delta State-based technology services company dedicated to keeping homes, offices, schools, churches, and commercial facilities connected, secure, and powered without disruption.',
      'With over 7 years of practical industry experience, we combine neat installation standards, genuine hardware sourcing, and responsive local support so every network, security camera, ICT setup, and solar system performs reliably long after handover.',
    ],
    sectorsServed: ['Homes & Estates', 'Businesses & Offices', 'Schools', 'Churches', 'Organizations'],
    /**
     * Factual experience stat displayed as a single clean highlight in the About section.
     *
     * FUTURE EXPANSION — REAL PROJECT & CLIENT NUMBERS:
     * When you are ready to display verified project or client counts alongside your
     * years of experience, add an array here (for example):
     *
     * additionalMetrics: [
     *   { value: 120, suffix: '+', label: 'Completed Installations' },
     *   { value: 95, suffix: '+', label: 'Active Clients in Delta State' },
     * ],
     */
    experienceHighlight: {
      years: 7,
      suffix: '+',
      label: 'Years of Industry Experience',
      detail:
        'Proven field expertise designing, installing, and maintaining networks, CCTV surveillance, ICT infrastructure, and solar energy systems across Warri and Delta State.',
    },
  },

  // ---------------------------------------------------------------------------
  // 5. CORE SERVICES
  // ---------------------------------------------------------------------------
  services: [
    {
      id: 'network',
      title: 'Network & Internet Installation',
      shortLabel: 'Network & Internet Installation',
      description:
        'Fast, stable wired and wireless connectivity engineered for seamless coverage across homes, offices, and multi-building sites.',
      deliverables: [
        'Structured Cat6 cabling & tidy patch-panel termination',
        'Whole-building WiFi setup, routers & access points',
        'ISP link configuration & point-to-point wireless links',
        'Network auditing, speed optimization & troubleshooting',
      ],
      icon: 'wifi',
    },
    {
      id: 'cctv',
      title: 'CCTV Installation',
      shortLabel: 'CCTV Installation',
      description:
        'Clear day-and-night video security systems configured for live monitoring from your smartphone wherever you are.',
      deliverables: [
        'HD IP & analog indoor/outdoor camera installation',
        'DVR / NVR recording setup with proper storage sizing',
        'Secure remote mobile viewing on Android & iOS',
        'Routine camera servicing, upgrades & fault repair',
      ],
      icon: 'cctv',
    },
    {
      id: 'ict',
      title: 'General ICT Consultancy',
      shortLabel: 'General ICT Consultancy',
      description:
        'Practical, vendor-neutral technical guidance to help your organization buy the right equipment and avoid costly mistakes.',
      deliverables: [
        'IT infrastructure planning for new & expanding offices',
        'Equipment procurement guidance & hardware vetting',
        'Workstation, printer & business system deployment',
        'Ongoing technical advisory & on-site IT support',
      ],
      icon: 'laptop',
    },
    {
      id: 'solar',
      title: 'Solar Installation',
      shortLabel: 'Solar Installation',
      description:
        'Properly sized solar, inverter, and battery systems that deliver clean, quiet backup power for homes and commercial loads.',
      deliverables: [
        'Accurate load audits & solar system capacity sizing',
        'Monocrystalline solar panels, hybrid inverters & batteries',
        'Safe surge protection, earthing & clean electrical trunking',
        'System diagnostics, battery upgrades & preventive maintenance',
      ],
      icon: 'sun',
    },
    {
      id: 'web-seo',
      title: 'Website Design, Development & SEO',
      shortLabel: 'Website Design, Development & SEO',
      description:
        'Clean, mobile-first business websites engineered to load fast, convert visitors into enquiries, and rank higher on Google search.',
      deliverables: [
        'Custom responsive website design & development',
        'On-page & local SEO setup for stronger search rankings',
        'Mobile speed optimization, SSL security & domain setup',
        'Ongoing website updates, backups & technical maintenance',
      ],
      icon: 'globe',
    },
    {
      id: 'gmb',
      title: 'Google Business Profile for Small Businesses',
      shortLabel: 'Google Business Profile (Google My Business)',
      description:
        'Put your business on Google Search and Google Maps so local customers in Warri and Delta State can find, trust, and contact you effortlessly.',
      deliverables: [
        'Google My Business profile creation & verification support',
        'Accurate map pin, business hours, categories & service listings',
        'Local visibility optimization with photos & keyword-rich descriptions',
        'Customer review guidance & profile suspension recovery support',
      ],
      icon: 'store',
    },
  ] as ServiceItem[],

  // ---------------------------------------------------------------------------
  // 6. WHY CHOOSE US
  // ---------------------------------------------------------------------------
  whyChooseUs: [
    {
      id: 'experience',
      title: '7+ Years of Experience',
      description:
        'Hands-on technical expertise across residential, commercial, educational, and faith-based sites in Warri and Delta State.',
      icon: 'award',
    },
    {
      id: 'equipment',
      title: 'Quality Equipment',
      description:
        'We source genuine, durable routers, cameras, inverters, batteries, and cabling built to withstand Nigerian power and weather conditions.',
      icon: 'shield',
    },
    {
      id: 'installation',
      title: 'Professional Installation',
      description:
        'Clean conduit routing, labeled cables, balanced solar arrays, and thorough testing before final sign-off.',
      icon: 'wrench',
    },
    {
      id: 'pricing',
      title: 'Affordable Pricing',
      description:
        'Clear, itemized quotes tailored to your real load and coverage requirements with zero hidden charges.',
      icon: 'wallet',
    },
    {
      id: 'response',
      title: 'Fast Response',
      description:
        'Prompt scheduling for site surveys, new deployments, and urgent troubleshooting anywhere in Warri and neighboring towns.',
      icon: 'zap',
    },
    {
      id: 'support',
      title: 'After-Sales Support',
      description:
        'We stay reachable after handover for user walkthroughs, routine maintenance, and future system expansions.',
      icon: 'headphones',
    },
  ] as WhyChooseUsItem[],

  // ---------------------------------------------------------------------------
  // 7. HOW WE WORK (4-STEP PROCESS)
  // ---------------------------------------------------------------------------
  processSteps: [
    {
      stepNumber: '01',
      title: 'Consultation',
      description:
        'Tell us your goals via phone, WhatsApp, or email so we understand your building layout, power needs, or connectivity challenges.',
    },
    {
      stepNumber: '02',
      title: 'Site Survey & Quote',
      description:
        'We inspect your location, measure signal or power load requirements, and provide a transparent, itemized proposal.',
    },
    {
      stepNumber: '03',
      title: 'Installation',
      description:
        'Our technicians complete clean cabling, mounting, configuration, and safety checks with minimal disruption to your daily activities.',
    },
    {
      stepNumber: '04',
      title: 'Support & Maintenance',
      description:
        'We walk you through mobile monitoring and daily operation, backed by dependable ongoing technical support whenever you need us.',
    },
  ] as ProcessStep[],

  // ---------------------------------------------------------------------------
  // 8. GALLERY / PROJECT SHOWCASE
  // ---------------------------------------------------------------------------
  /**
   * HOW TO REPLACE WITH YOUR REAL PROJECT PHOTOS:
   * 1. Place your real photos inside `/src/assets/images/` (or `/public/projects/`).
   * 2. Update the `image` path, `title`, `location`, `summary`, and `alt` text below.
   * 3. Add as many items as you like — category filter tabs update automatically.
   */
  galleryCategories: ['All', 'Network', 'CCTV', 'Solar', 'ICT'] as GalleryCategory[],
  galleryProjects: [
    {
      id: 'proj-network',
      title: 'Structured Office Network & Switch Rack',
      category: 'Network',
      location: 'Warri Commercial District',
      summary:
        'End-to-end Cat6 structured cabling, labeled patch panels, gigabit switches, and seamless dual-band WiFi access points.',
      image: '/src/assets/images/project_network_cabling_1795707989246.jpg',
      alt: 'Organized enterprise network server rack with neatly dressed blue and gray Cat6 patch cables',
    },
    {
      id: 'proj-cctv',
      title: 'Multi-Zone IP CCTV Surveillance Array',
      category: 'CCTV',
      location: 'Effurun / Warri',
      summary:
        'Weatherproof outdoor IP bullet and dome cameras mounted in protective conduit with NVR storage and mobile remote viewing.',
      image: '/src/assets/images/project_cctv_surveillance_1795707990072.jpg',
      alt: 'Weatherproof white IP bullet and dome CCTV cameras neatly mounted on a modern building facade',
    },
    {
      id: 'proj-solar',
      title: 'Hybrid Solar Inverter & Battery Backup Room',
      category: 'Solar',
      location: 'Warri, Delta State',
      summary:
        'Clean wall-mounted hybrid inverters, stacked lithium battery storage, surge protection, and neat electrical trunking for 24/7 power.',
      image: '/src/assets/images/project_solar_power_1795707991269.jpg',
      alt: 'Clean hybrid solar inverter and lithium battery wall installation with neat white PVC conduit trunking',
    },
    {
      id: 'proj-ict',
      title: 'Corporate ICT Workspace & WiFi Deployment',
      category: 'ICT',
      location: 'Delta State Office Suite',
      summary:
        'Workstation procurement guidance, clean cable management, ceiling-mounted business WiFi access points, and local support setup.',
      image: '/src/assets/images/project_ict_workspace_1795707990775.jpg',
      alt: 'Modern business ICT office setup with structured dual-monitor desks and ceiling-mounted WiFi access point',
    },
  ] as GalleryProject[],

  // ---------------------------------------------------------------------------
  // FUTURE EXPANSION — REAL CLIENT TESTIMONIALS
  // ---------------------------------------------------------------------------
  // When you have verified feedback from real SunnyTech Hub clients, you can add
  // a `testimonials` array right here and render a dedicated section:
  //
  // testimonials: [
  //   {
  //     id: 'client-1',
  //     quote: 'Real client feedback describing the problem solved and installation quality.',
  //     author: 'Client Full Name',
  //     role: 'Managing Director',
  //     organization: 'Company / Church / School Name, Warri',
  //   },
  // ],

  // ---------------------------------------------------------------------------
  // 9. FREQUENTLY ASKED QUESTIONS (FAQ)
  // ---------------------------------------------------------------------------
  faqs: [
    {
      id: 'faq-timeframe',
      question: 'How long does an installation typically take?',
      answer:
        'Most home and small-office CCTV, WiFi, or starter solar setups are completed within 1 to 2 days after equipment confirmation. Larger multi-floor networking, commercial solar arrays, or full ICT office rollouts typically take 2 to 5 days depending on site size. We always provide a clear completion timeline during your site survey.',
    },
    {
      id: 'faq-warranty',
      question: 'Do your installations and equipment come with a warranty?',
      answer:
        'Yes. All equipment we supply—including solar panels, inverters, batteries, CCTV cameras, and networking hardware—carries the genuine manufacturer warranty, and our workmanship is backed by dedicated after-sales support to ensure everything operates reliably.',
    },
    {
      id: 'faq-areas',
      question: 'Which areas do you cover?',
      answer:
        'We are based in Warri, Delta State and serve Warri, Effurun, Udu, Ekpan, Jeddo, Ughelli, Sapele, Asaba, and surrounding communities across Delta State. We also handle scheduled commercial installations in neighboring states upon request.',
    },
    {
      id: 'faq-quotes',
      question: 'How do I get an accurate quote for my home or business?',
      answer:
        'You can call us, message us on WhatsApp, or use the contact form below to describe what you need. For solar sizing, multi-camera CCTV, or office cabling, we schedule a quick site survey so your quote reflects exact cable lengths, equipment specs, and load requirements with no guesswork.',
    },
    {
      id: 'faq-payment',
      question: 'What are your payment terms?',
      answer:
        'For hardware supply and installation projects, an initial deposit covers equipment procurement and mobilization, with the balance paid upon completion, full system testing, and client handover. Bank transfer and formal business invoicing are supported.',
    },
  ] as FaqItem[],
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? SITE_CONFIG.business.whatsappPrefillMessage;
  return `https://wa.me/${SITE_CONFIG.business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
