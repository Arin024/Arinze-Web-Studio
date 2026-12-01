import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Globe,
  LayoutGrid,
  List,
} from 'lucide-react';
import {
  CATEGORIES,
  PROJECTS,
  PROOF_METRICS,
  SERVICES,
  STUDIO_INFO,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { ContactSection } from './components/ContactSection';

type WorkViewMode = 'bento' | 'grouped';

const MARQUEE_PHRASES = [
  'Selected Works',
  'SaaS & FinTech',
  'EdTech & Institutional',
  'Hospitality & Web',
  'BursarIQ.com.ng',
  'ContractorYield.online',
  'PaycheckCompass.online',
  'Arinze Web Studio',
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Projects');
  const [viewMode, setViewMode] = useState<WorkViewMode>('bento');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [preselectedService, setPreselectedService] = useState<string>('SaaS & FinTech');
  const [heroImageError, setHeroImageError] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Projects') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      'All Projects': PROJECTS.length,
      'SaaS & FinTech': 0,
      'EdTech & Institutional': 0,
      'Hospitality & Web': 0,
    };
    for (const p of PROJECTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const groupedByCategory = useMemo(() => {
    const groups: Array<{
      category: Exclude<ProjectCategory, 'All Projects'>;
      subtitle: string;
      items: ProjectItem[];
    }> = [
      {
        category: 'SaaS & FinTech',
        subtitle: 'Precision estimating, job-costing, and US tax calculation web products.',
        items: PROJECTS.filter((p) => p.category === 'SaaS & FinTech'),
      },
      {
        category: 'EdTech & Institutional',
        subtitle: 'Multi-tenant academic portals, report cards, and bursary infrastructure.',
        items: PROJECTS.filter((p) => p.category === 'EdTech & Institutional'),
      },
      {
        category: 'Hospitality & Web',
        subtitle: 'Direct-booking hotel websites designed for mobile discovery and guest trust.',
        items: PROJECTS.filter((p) => p.category === 'Hospitality & Web'),
      },
    ];

    if (activeCategory === 'All Projects') return groups;
    return groups.filter((g) => g.category === activeCategory);
  }, [activeCategory]);

  const scrollToContact = (serviceChoice?: string) => {
    if (serviceChoice) {
      setPreselectedService(serviceChoice);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquireSimilar = (project: ProjectItem) => {
    setSelectedProject(null);
    scrollToContact(project.category);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#09090B]">
      <Navbar onStartProject={() => scrollToContact()} />

      <main className="flex-1">
        {/* Split-Screen Hero */}
        <section aria-labelledby="hero-heading" className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Typographic hierarchy & focal CTA */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-10 py-2">
                <div className="space-y-6">
                  <p className="text-sm font-medium text-zinc-500">
                    {STUDIO_INFO.shortFounder} · Full-Stack Web &amp; Product Studio · {STUDIO_INFO.location}
                  </p>

                  <h1
                    id="hero-heading"
                    className="font-display text-[clamp(2.4rem,4.6vw,4.15rem)] font-bold tracking-[-0.03em] leading-[1.06] text-zinc-950 max-w-2xl"
                  >
                    Websites and SaaS products built to earn trust and convert.
                  </h1>

                  <p className="text-base sm:text-lg leading-relaxed text-zinc-600 max-w-xl">
                    I design and engineer fast, focused web software — from contractor margin tools
                    and US paycheck calculators to multi-tenant Nigerian school portals and
                    direct-booking hotel sites.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="#work"
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>Explore Selected Work</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    <a
                      href={STUDIO_INFO.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-zinc-900 bg-white border border-zinc-200 rounded-lg hover:border-zinc-400 transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <Github className="w-4 h-4 text-zinc-700" />
                      <span>GitHub · {STUDIO_INFO.githubUsername}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                    </a>
                  </div>

                  {/* Clean unboxed recent launch directory */}
                  <div className="pt-5 border-t border-zinc-200 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-zinc-500">
                    <span className="font-semibold text-zinc-900">Latest Launches:</span>
                    <a
                      href="https://contractoryield.online"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono hover:text-[#2563EB] underline-offset-4 hover:underline transition-colors"
                    >
                      ContractorYield.online
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href="https://paycheckcompass.online"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono hover:text-[#2563EB] underline-offset-4 hover:underline transition-colors"
                    >
                      PaycheckCompass.online
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href="https://bursariq.com.ng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono hover:text-[#2563EB] underline-offset-4 hover:underline transition-colors"
                    >
                      BursarIQ.com.ng
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Matching-height editorial showcase container */}
              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-200 min-h-[320px] sm:min-h-[380px] lg:min-h-0">
                {!heroImageError ? (
                  <img
                    src={STUDIO_INFO.heroImage}
                    alt="Minimalist web design and software engineering studio desk at Arinze Web Studio"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-950 to-slate-900 flex flex-col items-center justify-center p-10 text-center text-white">
                    <Globe className="w-10 h-10 text-zinc-400 mb-3" />
                    <span className="font-display text-2xl font-bold">{STUDIO_INFO.brand}</span>
                    <span className="text-xs text-zinc-400 mt-1">
                      SaaS · EdTech · Hospitality Web
                    </span>
                  </div>
                )}

                {/* Measured scrim overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-6 sm:p-7">
                  <p className="text-xs font-medium text-zinc-300">
                    Featured Flagship · EdTech &amp; Institutional
                  </p>
                  <div className="mt-1.5 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-xl font-semibold text-white">
                        BursarIQ School OS
                      </p>
                      <p className="font-mono text-xs text-zinc-300 mt-0.5">
                        bursariq.com.ng
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(PROJECTS[0])}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-zinc-950 bg-white rounded-lg hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inspect</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width Proof Strip directly below Hero split */}
            <div className="mt-14 pt-10 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {PROOF_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <p className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-950 tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-sm font-semibold text-zinc-900">{metric.label}</p>
                  <p className="text-xs leading-relaxed text-zinc-500">{metric.context}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Marquee Section Divider */}
        <div
          aria-hidden="true"
          className="border-y border-zinc-200 bg-white py-3.5 overflow-hidden select-none"
        >
          <div className="animate-studio-marquee">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0">
                {MARQUEE_PHRASES.map((phrase) => (
                  <span
                    key={`${dup}-${phrase}`}
                    className="inline-flex items-center text-xs font-medium tracking-wide text-zinc-500 px-5 whitespace-nowrap"
                  >
                    <span>{phrase}</span>
                    <span className="ml-10 text-zinc-300">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Categorized Selected Work Section */}
        <section id="work" aria-labelledby="work-heading" className="py-24 sm:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
            {/* Section header + Interactive Filter Controls */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-semibold text-[#2563EB]">Selected Portfolio</p>
                <h2
                  id="work-heading"
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
                >
                  Categorized platforms, calculators, and client websites.
                </h2>
                <p className="text-[15px] leading-relaxed text-zinc-600">
                  Every project below is live in production. Filter by vertical or inspect any
                  card for a structured breakdown of the problem solved and core capabilities.
                </p>
              </div>

              {/* Layout mode switch */}
              <div className="flex items-center gap-1 p-1 bg-zinc-100 border border-zinc-200 rounded-lg self-start lg:self-end shrink-0">
                <button
                  type="button"
                  onClick={() => setViewMode('bento')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    viewMode === 'bento'
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Showcase Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grouped')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    viewMode === 'grouped'
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span>By Category</span>
                </button>
              </div>
            </div>

            {/* Interactive Category Filter Bar */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2 pb-2 border-b border-zinc-200"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-zinc-950 text-white'
                        : 'bg-transparent text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive ? 'text-zinc-300' : 'text-zinc-400'
                      }`}
                    >
                      {categoryCounts[category]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Portfolio Display: Bento Showcase Grid OR Grouped Category Breakdown */}
            {viewMode === 'bento' ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    featured={
                      activeCategory === 'All Projects' && Boolean(project.featuredSpan)
                    }
                    onSelect={setSelectedProject}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-16">
                {groupedByCategory.map((group) => (
                  <div key={group.category} className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-zinc-200">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                        {group.category}
                      </h3>
                      <p className="text-sm text-zinc-500">{group.subtitle}</p>
                    </div>

                    <div className="divide-y divide-zinc-200 border-b border-zinc-200">
                      {group.items.map((project) => (
                        <div
                          key={project.id}
                          className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                        >
                          <div className="lg:col-span-4 space-y-1.5">
                            <div className="flex items-center gap-2 text-xs text-zinc-500">
                              <span className="font-mono tabular-nums text-zinc-900 font-medium">
                                {project.index}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{project.productType}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{project.year}</span>
                            </div>
                            <h4 className="font-display text-xl font-semibold text-zinc-950">
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="hover:text-[#2563EB] transition-colors cursor-pointer text-left"
                              >
                                {project.title}
                              </button>
                            </h4>
                            <p className="font-mono text-xs text-zinc-500">{project.domain}</p>
                          </div>

                          <div className="lg:col-span-5 space-y-2">
                            <p className="text-[15px] leading-relaxed text-zinc-600">
                              {project.shortDescription}
                            </p>
                            <p className="text-xs text-zinc-400">
                              {project.stack.join(' · ')}
                            </p>
                          </div>

                          <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-4 pt-1">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="text-sm font-semibold text-zinc-900 hover:text-[#2563EB] underline-offset-4 hover:underline transition-colors whitespace-nowrap cursor-pointer"
                            >
                              Case Overview
                            </button>
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-zinc-950 rounded-lg hover:bg-[#2563EB] transition-colors whitespace-nowrap"
                            >
                              <span>Visit Live</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Services Section — Natural Editorial Numbering */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="py-24 sm:py-28 bg-white border-t border-zinc-200"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24 self-start">
                <p className="text-xs font-semibold text-[#2563EB]">Studio Capabilities</p>
                <h2
                  id="services-heading"
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
                >
                  Six ways I help businesses ship online properly.
                </h2>
                <p className="text-[15px] leading-relaxed text-zinc-600">
                  Every engagement begins with the same standard: software that loads fast,
                  reads cleanly on a phone screen, and turns visitors into paying customers.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {SERVICES.map((service) => (
                  <div
                    key={service.index}
                    className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start group"
                  >
                    <span className="sm:col-span-1 font-mono text-sm font-medium text-zinc-400 tabular-nums pt-1">
                      {service.index}
                    </span>

                    <div className="sm:col-span-8 space-y-2">
                      <h3 className="font-display text-xl font-semibold text-zinc-950">
                        {service.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-zinc-600">
                        {service.summary}
                      </p>
                      <p className="text-xs text-zinc-400 pt-1">{service.deliverable}</p>
                    </div>

                    <div className="sm:col-span-3 flex sm:justify-end pt-1">
                      <button
                        type="button"
                        onClick={() => scrollToContact(service.categoryMatch)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 hover:text-[#2563EB] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Inquire</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Founder Ethos & About Section — High-Contrast Editorial Band */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="py-24 sm:py-28 bg-[#09090B] text-zinc-100"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Narrative */}
              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs font-semibold text-blue-400 tracking-wide">
                  Why Work With a Studio of One
                </p>
                <h2
                  id="about-heading"
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
                >
                  You speak directly with the engineer who builds your product — start to finish.
                </h2>
                <div className="space-y-4 text-[15px] leading-relaxed text-zinc-300 tracking-[0.01em] max-w-2xl">
                  <p>
                    I&apos;m {STUDIO_INFO.founder}, founder of {STUDIO_INFO.brand}. Most
                    businesses lose customers before a conversation even starts — because their
                    website is slow on mobile, unclear about pricing, or built on bloated templates
                    that get in the way.
                  </p>
                  <p>
                    Whether shipping a multi-tenant school portal like BursarIQ, a precision margin
                    calculator like ContractorYield, or a custom-domain hotel website, there is no
                    account manager relaying messages to a developer you will never meet. You reach
                    me directly on WhatsApp, phone, or email — and I architect, build, test on real
                    devices, and deploy the site myself.
                  </p>
                </div>

                {/* Unboxed operating principles */}
                <div className="pt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-zinc-400">
                  <span className="text-white">Direct WhatsApp access</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-white">Fixed project scope</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-white">Tested on real phones</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-white">Post-launch reliability</span>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={STUDIO_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-zinc-950 bg-white rounded-lg hover:bg-zinc-200 transition-colors whitespace-nowrap"
                  >
                    <Github className="w-4 h-4" />
                    <span>Explore GitHub ({STUDIO_INFO.githubUsername})</span>
                  </a>
                  <a
                    href={STUDIO_INFO.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-white border border-zinc-700 rounded-lg hover:border-zinc-400 transition-colors whitespace-nowrap"
                  >
                    <span>Live Netlify Studio</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Quote & Studio Reference Card (No thick left accent border — clean all-around hairline) */}
              <div className="lg:col-span-5 bg-zinc-950 border border-zinc-800 rounded-2xl p-8 sm:p-10 space-y-8">
                <blockquote className="font-display text-xl sm:text-2xl leading-snug text-white font-medium">
                  &ldquo;{STUDIO_INFO.quote}&rdquo;
                </blockquote>

                <div className="pt-6 border-t border-zinc-800 space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {STUDIO_INFO.founder}
                    </p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Founder &amp; Full-Stack Developer · {STUDIO_INFO.brand}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2 text-xs">
                    <div>
                      <p className="text-zinc-500">GitHub Handle</p>
                      <p className="font-mono text-zinc-200 mt-0.5">@{STUDIO_INFO.githubUsername}</p>
                    </div>
                    <div>
                      <p className="text-zinc-500">Primary Studio URL</p>
                      <p className="font-mono text-zinc-200 mt-0.5 truncate">
                        arinze-web-studio.netlify.app
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Contact & Project Brief Section */}
        <ContactSection preselectedService={preselectedService} />
      </main>

      {/* Clean Minimalist Footer */}
      <footer className="bg-white border-t border-zinc-200 py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-200">
            <div className="md:col-span-5 space-y-3">
              <a
                href="#top"
                className="font-display text-lg font-bold tracking-tight text-zinc-950"
              >
                {STUDIO_INFO.brand}
              </a>
              <p className="text-sm leading-relaxed text-zinc-600 max-w-sm">
                Modern websites, FinTech calculators, and institutional web platforms built by a
                developer who answers his own phone.
              </p>
              <p className="text-xs font-mono text-zinc-500 pt-1">
                <a
                  href={STUDIO_INFO.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#2563EB] transition-colors"
                >
                  arinze-web-studio.netlify.app
                </a>
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="font-display text-sm font-semibold text-zinc-950">
                Live Projects
              </h3>
              <ul className="space-y-2 text-sm text-zinc-600">
                {PROJECTS.map((project) => (
                  <li key={project.id}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors"
                    >
                      <span>{project.title}</span>
                      <span className="text-xs text-zinc-400">· {project.category}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="font-display text-sm font-semibold text-zinc-950">
                Connect
              </h3>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li>
                  <a
                    href={STUDIO_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    GitHub ({STUDIO_INFO.githubUsername})
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    WhatsApp Chat
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="hover:text-[#2563EB] transition-colors font-mono text-xs tabular-nums"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
            <span>
              &copy; {new Date().getFullYear()} {STUDIO_INFO.brand}. Built by{' '}
              {STUDIO_INFO.shortFounder}.
            </span>
            <div className="flex items-center gap-6">
              <a href="#work" className="hover:text-zinc-950 transition-colors">
                Work
              </a>
              <a href="#services" className="hover:text-zinc-950 transition-colors">
                Services
              </a>
              <a href="#about" className="hover:text-zinc-950 transition-colors">
                About
              </a>
              <a href="#contact" className="hover:text-zinc-950 transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Case Study Lightbox Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquireSimilar={handleInquireSimilar}
      />
    </div>
  );
}
