export const STUDIO_CONFIG = {
  name: 'Site Happens',
  email: 'sitehappens.today@gmail.com',
  phoneDisplay: '+263 71 618 6802',
  phoneHref: '+263716186802',
  whatsappNumber: '263716186802',
  logoPath: '/assets/aistudio/New_Project_27__3D1F17A__b61da880.png',
  promoVideoPath: '/assets/aistudio/SiteHappens_Ad__768FB3C__bf4dbce0.mp4',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export interface SocialLinkConfig {
  label: string;
  /** Paste your live profile URL here when ready (e.g. "https://instagram.com/yourhandle"). */
  url: string;
  placeholderHandle: string;
}

/**
 * Configurable social links. Leave `url` empty until your official profile is ready.
 * Empty URLs are rendered without broken links so visitors never hit dead pages.
 */
export const SOCIAL_LINKS: SocialLinkConfig[] = [
  { label: 'Instagram', url: '', placeholderHandle: '@sitehappens' },
  { label: 'LinkedIn', url: '', placeholderHandle: 'Site Happens' },
  { label: 'X', url: '', placeholderHandle: '@sitehappens' },
];

export interface ServiceItem {
  number: string;
  title: string;
  formValue: string;
  description: string;
  idealFor: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Custom Business Websites',
    formValue: 'Custom Business Website',
    description:
      'Tailored multi-page websites built around your brand identity, messaging, and customer journey — designed to establish credibility and turn visitors into genuine enquiries.',
    idealFor: 'Established businesses and growing teams',
  },
  {
    number: '02',
    title: 'Landing Pages',
    formValue: 'Landing Page',
    description:
      'Focused, fast-loading campaign pages crafted with clear hierarchy and decisive calls to action to convert traffic from search, ads, or social media.',
    idealFor: 'Product launches, campaigns, and lead generation',
  },
  {
    number: '03',
    title: 'Portfolio Websites',
    formValue: 'Portfolio Website',
    description:
      'Editorial, distraction-free showcases that put your strongest work front and centre with smooth navigation, responsive galleries, and effortless viewing on every screen.',
    idealFor: 'Architects, photographers, studios, and consultants',
  },
  {
    number: '04',
    title: 'E-commerce Websites',
    formValue: 'E-commerce Website',
    description:
      'Thoughtfully structured online stores with clean product presentation, intuitive filtering, friction-free carts, and mobile-first browsing built for confident purchasing.',
    idealFor: 'Independent brands and retail stores',
  },
  {
    number: '05',
    title: 'Website Redesigns',
    formValue: 'Website Redesign',
    description:
      'Modernising dated, slow, or inconsistent sites with refined typography, sharper structure, improved mobile usability, and a stronger visual presence.',
    idealFor: 'Brands outgrowing their existing website',
  },
  {
    number: '06',
    title: 'Website Maintenance',
    formValue: 'Website Maintenance',
    description:
      'Ongoing updates, content edits, performance refinements, and reliability checks to keep your website sharp, current, and running smoothly after launch.',
    idealFor: 'Businesses wanting dependable post-launch care',
  },
];

export interface VideoCaption {
  start: number;
  end: number;
  text: string;
}

export const PROMO_VIDEO_CAPTIONS: VideoCaption[] = [
  { start: 0, end: 3.1, text: 'Your business deserves more than just a social media page.' },
  { start: 3.1, end: 6.2, text: "It's time to take your business online." },
  { start: 6.2, end: 8.8, text: 'Introducing Site Happens.' },
  {
    start: 8.8,
    end: 15.0,
    text: 'Bringing your ideas to life with modern, professional websites designed to help your business stand out.',
  },
  {
    start: 15.0,
    end: 19.6,
    text: "Whether you're looking for a business website, an online booking platform, or something uniquely yours...",
  },
  { start: 19.6, end: 23.0, text: "...we've got you covered." },
  {
    start: 23.0,
    end: 28.0,
    text: 'Site Happens. Your business. Your website. Your online presence.',
  },
  { start: 28.0, end: 35.0, text: 'Get in touch today — sitehappens.today@gmail.com' },
];

export type PortfolioCategory =
  | 'All'
  | 'Hospitality'
  | 'Fashion'
  | 'Technology'
  | 'Wellness'
  | 'Services'
  | 'E-commerce';

export interface PortfolioProject {
  id: 'restaurant' | 'fashion' | 'tech' | 'wellness' | 'services' | 'ecommerce';
  name: string;
  category: Exclude<PortfolioCategory, 'All'>;
  industryLabel: string;
  description: string;
  highlights: string;
  palette: {
    bg: string;
    surface: string;
    ink: string;
    accent: string;
  };
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Hospitality',
  'Fashion',
  'Technology',
  'Wellness',
  'Services',
  'E-commerce',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'restaurant',
    name: 'Sable & Hearth',
    category: 'Hospitality',
    industryLabel: 'Restaurant & Food',
    description:
      'A warm, editorial dining website featuring seasonal menu filtering, wood-fired tasting notes, and an interactive table reservation flow.',
    highlights: 'Interactive Menu · Table Booking',
    palette: {
      bg: '#FAF6F0',
      surface: '#F1E9DD',
      ink: '#261812',
      accent: '#9C4A33',
    },
  },
  {
    id: 'fashion',
    name: 'Maison Kova',
    category: 'Fashion',
    industryLabel: 'Fashion & Clothing',
    description:
      'Minimalist gallery lookbook built around refined silhouettes, collection switching, garment sizing, and a clean slide-out shopping bag.',
    highlights: 'Lookbook Filter · Garment Bag',
    palette: {
      bg: '#F7F5F2',
      surface: '#ECE8E2',
      ink: '#141414',
      accent: '#6F675F',
    },
  },
  {
    id: 'tech',
    name: 'Relaystack',
    category: 'Technology',
    industryLabel: 'Technology',
    description:
      'High-clarity software product site with workflow tabs, monthly-to-annual billing comparison, and a live throughput estimator.',
    highlights: 'Workflow Tabs · Plan Estimator',
    palette: {
      bg: '#0B1220',
      surface: '#121C30',
      ink: '#F1F5F9',
      accent: '#3B82F6',
    },
  },
  {
    id: 'wellness',
    name: 'Solis Botanica',
    category: 'Wellness',
    industryLabel: 'Beauty & Wellness',
    description:
      'Calm, mineral-toned sanctuary website guiding guests through botanical treatments, rituals, and an interactive appointment selector.',
    highlights: 'Treatment Menu · Slot Picker',
    palette: {
      bg: '#F2F4F0',
      surface: '#E3E8DF',
      ink: '#1E241E',
      accent: '#4F6552',
    },
  },
  {
    id: 'services',
    name: 'Harlow & Reid',
    category: 'Services',
    industryLabel: 'Professional Services',
    description:
      'Measured advisory and corporate law presence with structured practice areas, expandable legal briefs, and consultation scheduling.',
    highlights: 'Practice Areas · Consultation Form',
    palette: {
      bg: '#FCFCFA',
      surface: '#F0F1EE',
      ink: '#112238',
      accent: '#9A7D49',
    },
  },
  {
    id: 'ecommerce',
    name: 'Kuro Studio Goods',
    category: 'E-commerce',
    industryLabel: 'E-commerce',
    description:
      'Tactile home-objects storefront featuring category browsing, custom product illustrations, quantity controls, and real-time bag totals.',
    highlights: 'Product Grid · Live Checkout Bag',
    palette: {
      bg: '#F4F3EF',
      surface: '#E8E5DD',
      ink: '#1C1C1C',
      accent: '#7A4E36',
    },
  },
];

export const WEBSITE_TYPES = [
  'Custom Business Website',
  'Landing Page',
  'Portfolio Website',
  'E-commerce Website',
  'Website Redesign',
  'Website Maintenance',
  'Not sure yet — let us advise',
];

export const BUDGET_OPTIONS = [
  'Under $500',
  '$500 – $1,200',
  '$1,200 – $2,500',
  '$2,500 – $5,000',
  '$5,000+',
  'To be discussed',
];

export const CONTACT_METHODS = ['Email', 'WhatsApp', 'Phone Call'] as const;

export const STUDIO_PRINCIPLES = [
  {
    number: '01',
    title: 'Clarity before decoration',
    description:
      'Every section earns its space. We structure copy, hierarchy, and navigation so visitors understand what you offer within seconds.',
  },
  {
    number: '02',
    title: 'Built for every screen',
    description:
      'From small smartphones to widescreen monitors, typography, spacing, media, and forms remain balanced and effortless to use.',
  },
  {
    number: '03',
    title: 'Distinctive by design',
    description:
      'Your website should reflect your business — not look like a recycled template. Every layout, tone, and interaction is intentional.',
  },
];
