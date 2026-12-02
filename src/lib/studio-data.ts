export interface Discipline {
  id: string;
  number: string;
  title: string;
  tags: string[];
  summary: string;
  deliverables: string[];
}

export interface StudioWork {
  id: string;
  title: string;
  client: string;
  category: 'Web Design' | 'Brand Identity' | 'Product UI';
  year: string;
  metric: string;
  summary: string;
  challenge: string;
  outcome: string;
  stack: string[];
  visualTheme: 'architecture' | 'luxury-brand' | 'spatial-saas' | 'automotive';
}

export const CLIENT_LOGOS = [
  'POLAR',
  'SOLVÉ STUDIO',
  'AURELIA',
  'VOLVE',
  'MONOLITH',
  'NORDIC LAB',
  'ATELIER K',
  'VERA ARCH',
];

export const DISCIPLINES: Discipline[] = [
  {
    id: 'web-design',
    number: '01',
    title: 'Web Design',
    tags: ['Art Direction', 'Editorial Systems', 'Responsive UI', 'Landing Pages', 'Design Systems'],
    summary:
      'High-contrast editorial websites engineered to communicate authority in the first three seconds — tailored typography, spatial rhythm, and zero template feel.',
    deliverables: ['Interactive Figma Prototypes', 'Tokenized Design System', 'Responsive Breakpoints'],
  },
  {
    id: 'development',
    number: '02',
    title: 'Development',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'WebGL & Canvas', 'Full-Stack APIs'],
    summary:
      'Production-grade front-end and full-stack builds with sub-second loads, GPU-composited micro-interactions, and clean maintainable architecture.',
    deliverables: ['Next.js App Router Build', 'SEO & Core Web Vitals 95+', 'CI/CD & Edge Deployment'],
  },
  {
    id: 'brand-identity',
    number: '03',
    title: 'Brand Identity',
    tags: ['Visual Direction', 'Typography', 'Logo Systems', 'Guidelines', 'Art Assets'],
    summary:
      'Cohesive visual identities built for ambitious founders — pairing refined serif/sans typography with disciplined color systems that age gracefully.',
    deliverables: ['Brand Book & Palette', 'Editorial Type Scale', 'Social & Launch Kit'],
  },
  {
    id: 'motion-systems',
    number: '04',
    title: 'Motion & Interaction',
    tags: ['Scroll Choreography', 'Micro-Interactions', 'Canvas Particles', 'Spatial Glass'],
    summary:
      'Tactile motion language inspired by hardware and spatial interfaces — purposeful transitions that guide attention without slowing the user down.',
    deliverables: ['Spring Motion Curves', 'Interactive Hero Canvas', 'Reduced-Motion Fallbacks'],
  },
];

export const SELECTED_WORKS: StudioWork[] = [
  {
    id: 'nordic-form',
    title: 'Nordic Form — Architectural Furniture',
    client: 'Nordic Form Studio',
    category: 'Web Design',
    year: '2026',
    metric: '+148% Inquiry Rate',
    summary:
      'A dark-to-alabaster editorial flagship showcasing sculptural timber and limestone furniture with fluid scroll choreography.',
    challenge:
      'Their legacy catalog felt flat and failed to justify bespoke five-figure pricing to interior architects.',
    outcome:
      'Rebuilt the digital showroom around tactile material close-ups, generous negative space, and an interactive specification drawer.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Custom Canvas'],
    visualTheme: 'architecture',
  },
  {
    id: 'aurelia-maison',
    title: 'Aurelia — Luxury Branding Maison',
    client: 'Aurelia Paris',
    category: 'Brand Identity',
    year: '2026',
    metric: '3.4× Time on Site',
    summary:
      'Minimalist digital identity pairing Instrument Serif italics with obsidian-and-champagne editorial layouts for a boutique brand house.',
    challenge:
      'Needed a digital presence that felt like flipping through a physical print monograph while loading instantaneously on mobile.',
    outcome:
      'Delivered a modular editorial system with bespoke art direction, interactive lookbooks, and a frictionless discovery call flow.',
    stack: ['Art Direction', 'Figma', 'Next.js', 'Motion CSS'],
    visualTheme: 'luxury-brand',
  },
  {
    id: 'pulse-spatial',
    title: 'Veloce — Spatial Telemetry Suite',
    client: 'Veloce Cloud',
    category: 'Product UI',
    year: '2026',
    metric: '99.4 Lighthouse',
    summary:
      'VisionOS-inspired translucent analytics workspace designed for engineering leads monitoring live infrastructure and latency.',
    challenge:
      'Operators suffered alert fatigue from cluttered dark dashboards packed with neon colors and low-contrast charts.',
    outcome:
      'Introduced disciplined semantic colors, tabular monospace telemetry, and frosted spatial containers with dual Dark & Warm modes.',
    stack: ['React 19', 'TypeScript', 'Spatial Glass UI', 'SVG Telemetry'],
    visualTheme: 'spatial-saas',
  },
  {
    id: 'kinetix-motors',
    title: 'Kinetix — Electric Mobility Flagship',
    client: 'Kinetix Mobility',
    category: 'Web Design',
    year: '2025',
    metric: '12K Pre-Orders',
    summary:
      'Interactive launch experience for an urban electric coupe featuring specification configurators and kinetic editorial typography.',
    challenge:
      'Communicate range, engineering precision, and cabin minimalism in a single scrollable launch story.',
    outcome:
      'Engineered an interactive spec showcase with instant trim previews and a streamlined reservation flow.',
    stack: ['Next.js', 'Tailwind CSS', 'Interactive UI', 'Vercel Edge'],
    visualTheme: 'automotive',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Strategy',
    desc: 'We audit positioning, audience psychology, and conversion bottlenecks before opening a single design file.',
  },
  {
    step: '02',
    title: 'Design',
    desc: 'Editorial art direction, bespoke typography, and interactive prototypes refined down to the last pixel.',
  },
  {
    step: '03',
    title: 'Build',
    desc: 'Clean Next.js & TypeScript engineering with buttery 60fps motion, responsive layouts, and strict performance budgets.',
  },
  {
    step: '04',
    title: 'Launch',
    desc: 'Zero-downtime deployment, analytics instrumentation, and ongoing iteration so the site keeps compounding.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'From the very first concept, the attention to typography, spacing, and motion elevated our brand beyond every competitor in our category.',
    author: 'Elena Vance',
    role: 'Founder, Aurelia Maison',
  },
  {
    quote:
      'Not just a pretty landing page — our inbound architectural inquiries more than doubled within the first month of launching the new showcase.',
    author: 'Marcus Lindqvist',
    role: 'Creative Director, Nordic Form',
  },
  {
    quote:
      'Rare combination of editorial visual taste and clean production engineering. Fast, responsive on every device, and zero bloat.',
    author: 'Daniel Park',
    role: 'VP of Product, Veloce Cloud',
  },
];
