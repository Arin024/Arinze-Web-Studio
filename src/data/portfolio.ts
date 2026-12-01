export type ProjectCategory =
  | 'All Projects'
  | 'SaaS & FinTech'
  | 'EdTech & Institutional'
  | 'Hospitality & Web';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  domain: string;
  url: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  productType: string;
  year: string;
  isNew?: boolean;
  featuredSpan?: boolean;
  image: string;
  imageAlt: string;
  fallbackTone: string;
  tagline: string;
  shortDescription: string;
  fullOverview: string;
  problemSolved: string;
  keyCapabilities: string[];
  stack: string[];
  targetAudience: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  summary: string;
  deliverable: string;
  categoryMatch: string;
}

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export const STUDIO_INFO = {
  brand: 'Arinze Web Studio',
  founder: 'Nwajiaku Arinzechukwu Christian',
  shortFounder: 'Arinzechukwu Christian',
  location: 'Nigeria · Working Worldwide',
  portfolioUrl: 'https://arinze-web-studio.netlify.app/',
  githubUsername: 'Arin024',
  githubUrl: 'https://github.com/Arin024',
  email: 'christianarinze024@gmail.com',
  phoneDisplay: '+234 816 075 4659',
  phoneHref: 'tel:+2348160754659',
  whatsappUrl: 'https://wa.me/2348160754659',
  heroImage: '/src/assets/images/hero_studio_workspace_1796151991236.jpg',
  quote:
    'A digital product or website should make it easier for a customer to say yes — to calculate a margin, run a school smoothly, book a suite, or start a conversation. Everything I build works backward from that.',
};

export const CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'SaaS & FinTech',
  'EdTech & Institutional',
  'Hospitality & Web',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bursariq',
    index: '01',
    title: 'BursarIQ',
    domain: 'bursariq.com.ng',
    url: 'https://bursariq.com.ng',
    category: 'EdTech & Institutional',
    productType: 'Multi-Tenant School OS',
    year: '2026',
    isNew: true,
    featuredSpan: true,
    image: '/src/assets/images/project_bursariq_edtech_1796151993648.jpg',
    imageAlt: 'Modern West African academic campus courtyard representing BursarIQ school operations platform',
    fallbackTone: 'from-stone-900 via-zinc-900 to-zinc-800',
    tagline: 'School Operations, Academics, Portals & Bursary OS for Nigerian Institutions',
    shortDescription:
      'Complete multi-tenant school management and bursary platform built for primary, secondary, and tertiary institutions — unifying role-separated portals, automated termly and CGPA report cards, CBT exams, and reconciled tuition receipts.',
    fullOverview:
      'BursarIQ replaces fragmented spreadsheets, manual report booklets, and unverified fee ledgers with a unified institutional operating system tailored specifically to Nigerian schools, colleges, polytechnics, and universities.',
    problemSolved:
      'School administrators often juggle disconnected tools for fee reconciliation, attendance, and grading. BursarIQ connects bursary billing directly to academic workflows while keeping Parent, Student, Teacher, and Admin portals cleanly separated.',
    keyCapabilities: [
      'Role-separated Parent, Student, Teacher & Admin workspaces',
      'End-of-Term, Full-Session cumulative report cards & NUC/NBTE CGPA transcripts',
      'Reconciled tuition billing, fee tracking, and verifiable digital receipts',
      'Integrated attendance, behaviour logs, CBT assessments, and institutional web presence',
    ],
    stack: ['Multi-Tenant Architecture', 'Role-Based Portals', 'Bursary Ledger', 'Responsive Web App'],
    targetAudience: 'Primary, Secondary & Higher Education Institutions',
  },
  {
    id: 'contractoryield',
    index: '02',
    title: 'ContractorYield',
    domain: 'contractoryield.online',
    url: 'https://contractoryield.online',
    category: 'SaaS & FinTech',
    productType: 'Profitability & Estimating SaaS',
    year: '2026',
    isNew: true,
    image: '/src/assets/images/project_contractoryield_saas_1796151995323.jpg',
    imageAlt: 'Brass engineering calipers, architectural blueprints, and matte black tablet representing ContractorYield',
    fallbackTone: 'from-zinc-900 via-neutral-900 to-stone-800',
    tagline: 'Estimate Smarter. Price Better. Protect Your Profit.',
    shortDescription:
      'Professional contractor estimating and profitability platform helping trade contractors and builders calculate accurate job markups, burdened labor rates, overhead allocation, and true net profit margins.',
    fullOverview:
      'ContractorYield is engineered for independent trade contractors, remodelers, and construction leads who lose margin to hidden labor burden and underpriced overhead. Every quote breaks down true job profitability before a bid is sent.',
    problemSolved:
      'Confusing markup with margin and omitting payroll taxes, insurance, or non-billable hours quietly erodes contractor revenue. ContractorYield turns complex job-costing formulas into fast, repeatable bid calculations.',
    keyCapabilities: [
      'True margin vs. markup pricing engine with instant profit visibility',
      'Burdened labor cost modeling including payroll taxes, benefits, and downtime',
      'Structured overhead allocation across fixed monthly shop and fleet expenses',
      'Clean, mobile-friendly estimating workspace usable directly from the job site',
    ],
    stack: ['Financial Modeling Engine', 'React & TypeScript', 'Real-Time Calculations', 'SaaS Web App'],
    targetAudience: 'Trade Contractors, Builders & Remodeling Firms',
  },
  {
    id: 'paycheckcompass',
    index: '03',
    title: 'PaycheckCompass',
    domain: 'paycheckcompass.online',
    url: 'https://paycheckcompass.online',
    category: 'SaaS & FinTech',
    productType: 'US Tax & Take-Home Calculator',
    year: '2026',
    isNew: true,
    image: '/src/assets/images/project_paycheckcompass_fintech_1796151996309.jpg',
    imageAlt: 'Anodized compass dial, fountain pen, and structured ledger paper representing PaycheckCompass',
    fallbackTone: 'from-slate-900 via-zinc-900 to-slate-800',
    tagline: 'Precision US Paycheck & Take-Home Pay Calculator',
    shortDescription:
      'Fast, private US take-home pay calculator incorporating federal IRS Pub 15-T withholding schedules, FICA deductions, and all 50 state income tax rules with zero account friction.',
    fullOverview:
      'PaycheckCompass gives salaried and hourly US workers instant clarity into what actually lands in their bank account. Built for speed and privacy, it processes federal, FICA, and state-specific deductions directly in the browser.',
    problemSolved:
      'Most online paycheck tools bury users under ads, outdated tax brackets, or sign-up gates. PaycheckCompass delivers transparent, itemized pay-period breakdowns aligned with IRS Pub 15-T and 50-state tax logic.',
    keyCapabilities: [
      'Federal IRS Pub 15-T withholding schedules across filing statuses and pay frequencies',
      'Complete Social Security & Medicare (FICA) deduction calculations',
      'Coverage across all 50 US states including no-tax, flat-tax, and progressive brackets',
      'Instant client-side calculation with private, zero-tracking user experience',
    ],
    stack: ['IRS Pub 15-T Tax Engine', '50-State Schedules', 'Client-Side Privacy', 'Web Application'],
    targetAudience: 'US Employees, Job Seekers & Offer Negotiators',
  },
  {
    id: 'ultimate-palace-hotel',
    index: '04',
    title: 'The Ultimate Palace Hotel',
    domain: 'theultimatepalacehotel.com',
    url: 'https://theultimatepalacehotel.com/',
    category: 'Hospitality & Web',
    productType: 'Custom-Domain Hospitality Website',
    year: '2025',
    image: '/src/assets/images/project_ultimate_palace_hotel_1796151997771.jpg',
    imageAlt: 'Contemporary boutique hotel lobby and grand suite entrance representing The Ultimate Palace Hotel',
    fallbackTone: 'from-stone-900 via-neutral-800 to-zinc-900',
    tagline: 'Full Hotel Presence Built for First-Time Guest Confidence',
    shortDescription:
      'A complete custom-domain hotel website presenting rooms, facilities, and location with clarity — designed to build immediate credibility and shorten the journey from search to direct reservation.',
    fullOverview:
      'Built for The Ultimate Palace Hotel on its own custom domain, this website organizes accommodation tiers, on-site amenities, and directions so prospective travellers can evaluate the property and enquire directly without friction.',
    problemSolved:
      'First-time guests hesitate when they cannot inspect rooms, confirm amenities, or locate a hotel quickly on mobile. This build puts clear visuals, transparent property details, and direct booking touchpoints front and center.',
    keyCapabilities: [
      'Structured room showcase with clear guest-ready information hierarchy',
      'Dedicated facilities, location, and direct reservation contact flows',
      'Search-indexed custom domain deployment optimized for local discovery',
      'Fast mobile performance tested for travellers browsing on cellular connections',
    ],
    stack: ['Responsive Frontend', 'Hospitality UX', 'Local SEO Setup', 'Custom Domain Hosting'],
    targetAudience: 'Hotel Guests & Corporate Travellers',
  },
  {
    id: 'pointplux-hotel',
    index: '05',
    title: 'PointPlux Hotel',
    domain: 'arin024.github.io/pointplux-hotel-2',
    url: 'https://arin024.github.io/pointplux-hotel-2/index.html',
    category: 'Hospitality & Web',
    productType: 'Direct-Booking Hotel Site',
    year: '2025',
    image: '/src/assets/images/project_pointplux_hotel_1796151997538.jpg',
    imageAlt: 'Sunlit boutique hotel bedroom suite overlooking city terrace representing PointPlux Hotel',
    fallbackTone: 'from-neutral-900 via-stone-900 to-zinc-800',
    tagline: 'Room-First Boutique Hotel Experience',
    shortDescription:
      'A streamlined, room-first hotel website focused on what guests check immediately: room galleries, rates, key amenities, and a direct path to reach the front desk on mobile.',
    fullOverview:
      'PointPlux Hotel strips away clutter to guide visitors straight from the homepage into room galleries and direct front-desk reservations. Every section is paced for quick thumb navigation on phones.',
    problemSolved:
      'Bloated hospitality templates slow down mobile visitors and hide booking buttons. PointPlux keeps the conversion path short — rooms, rates, amenities, and direct contact in just a few taps.',
    keyCapabilities: [
      'Room-first visual layout highlighting suite options and amenities',
      'Short, high-conversion reservation enquiry path for phone and WhatsApp',
      'Lightweight static architecture for rapid load times across devices',
      'Clean visual hierarchy tailored for boutique hospitality branding',
    ],
    stack: ['Semantic HTML & CSS', 'Mobile-First UX', 'Direct Enquiry Funnel', 'GitHub Pages'],
    targetAudience: 'Boutique Hotel Guests & Weekend Stays',
  },
];

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '05',
    label: 'Live Production Builds',
    context: 'SaaS tools, school OS & hospitality sites shipped',
  },
  {
    value: '03',
    label: 'Core Product Verticals',
    context: 'FinTech calculators, EdTech portals & direct-booking hotels',
  },
  {
    value: '< 24h',
    label: 'Direct Founder Reply',
    context: 'Direct communication via WhatsApp, call, or email',
  },
  {
    value: '100%',
    label: 'Founder-Built Code',
    context: 'Architecture, UI design, testing & deployment by one studio',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01.',
    title: 'SaaS & Financial Web Applications',
    summary:
      'Interactive calculators, estimating engines, and focused web apps engineered for accuracy, clarity, and fast client-side execution.',
    deliverable: 'Product architecture · UI engineering · Production deployment',
    categoryMatch: 'SaaS & FinTech',
  },
  {
    index: '02.',
    title: 'Institutional & School Portals',
    summary:
      'Multi-tenant school operating systems with role-separated portals, automated report cards, attendance tracking, and reconciled bursary billing.',
    deliverable: 'Multi-role portals · Reporting workflows · Fee verification',
    categoryMatch: 'EdTech & Institutional',
  },
  {
    index: '03.',
    title: 'Hotel & Hospitality Websites',
    summary:
      'Room galleries, transparent rates, and direct reservation paths built for mobile guests who want to inspect and book without friction.',
    deliverable: 'Room-first layouts · Direct booking & WhatsApp enquiry flows',
    categoryMatch: 'Hospitality & Web',
  },
  {
    index: '04.',
    title: 'Business & Brand Websites',
    summary:
      'Clear, credible sites for companies that need to make a strong first impression the moment a prospective client searches their name.',
    deliverable: 'Custom responsive design · Fast load performance · Contact funnel',
    categoryMatch: 'Business Website',
  },
  {
    index: '05.',
    title: 'Website Redesign & Speed Overhaul',
    summary:
      'Rebuilding outdated or slow websites into sharp, mobile-ready experiences that reflect how your business operates today.',
    deliverable: 'UX audit · Visual modernization · Mobile & Core Web Vitals tuning',
    categoryMatch: 'Website Redesign',
  },
  {
    index: '06.',
    title: 'Technical SEO & Ongoing Maintenance',
    summary:
      'Structured metadata, clean domain configuration, and dependable post-launch support so your platform stays fast and searchable.',
    deliverable: 'On-page SEO · Custom domain setup · Ongoing updates',
    categoryMatch: 'SEO & Maintenance',
  },
];
