import { useState, useEffect, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolio';

interface ContactSectionProps {
  preselectedService: string;
}

const SERVICE_OPTIONS = [
  'SaaS & FinTech',
  'EdTech & Institutional',
  'Hospitality & Web',
  'Business Website',
  'Website Redesign',
  'SEO & Maintenance',
];

const TIMELINE_OPTIONS = [
  'Within 2–4 weeks',
  '1–2 months',
  'Flexible / Exploratory',
];

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService || SERVICE_OPTIONS[0]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const buildInquiryText = () => {
    return [
      `Hi Arinze, I'd like to discuss a ${service} project.`,
      `Name: ${name.trim() || 'Prospective Client'}`,
      `Email: ${email.trim() || 'Not provided'}`,
      `Target Timeline: ${timeline}`,
      `Project Brief: ${brief.trim()}`,
    ].join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) {
      setError('Please enter your name, email address, and a brief note about your project.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappDirectLink = `${STUDIO_INFO.whatsappUrl}?text=${encodeURIComponent(
    buildInquiryText()
  )}`;
  const mailtoDirectLink = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `Project Inquiry (${service}) — ${name.trim() || 'New Client'}`
  )}&body=${encodeURIComponent(buildInquiryText())}`;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-24 sm:py-28 border-t border-zinc-200 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Direct contact channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#2563EB]">
                Start a Conversation
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
              >
                Ready to build a product or website that earns trust?
              </h2>
              <p className="text-[15px] leading-relaxed text-zinc-600">
                Share a brief summary of what you are building — whether a FinTech SaaS tool, a
                school operating portal, or a direct-booking hotel site. I reply directly within
                one business day.
              </p>
            </div>

            {/* Direct studio channels */}
            <div className="border-t border-zinc-200 divide-y divide-zinc-200">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Email</p>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="text-sm font-semibold text-zinc-950 hover:text-[#2563EB] transition-colors truncate block"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(STUDIO_INFO.email, 'email')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-700 border border-zinc-200 rounded-lg bg-white hover:border-zinc-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Phone &amp; WhatsApp</p>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="font-mono text-sm font-medium text-zinc-950 hover:text-[#2563EB] transition-colors tabular-nums"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(STUDIO_INFO.phoneDisplay, 'phone')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-700 border border-zinc-200 rounded-lg bg-white hover:border-zinc-400 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <a
                    href={STUDIO_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-zinc-950 rounded-lg hover:bg-[#2563EB] transition-colors whitespace-nowrap"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">GitHub Profile</p>
                  <a
                    href={STUDIO_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm font-medium text-zinc-950 hover:text-[#2563EB] transition-colors"
                  >
                    github.com/{STUDIO_INFO.githubUsername}
                  </a>
                </div>
                <a
                  href={STUDIO_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>View Code</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Structured inquiry builder */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-10">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-semibold text-zinc-950">
                    Project Inquiry Brief
                  </h3>
                  <p className="text-sm text-zinc-500">
                    Fill out the essentials to prepare a structured WhatsApp or email message directly to Arinze.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="client-name" className="block text-xs font-semibold text-zinc-700">
                      Your Name
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Chinedu Okafor"
                      className="w-full px-4 py-3 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="client-email" className="block text-xs font-semibold text-zinc-700">
                      Email Address
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Interactive service selector */}
                <div className="space-y-2.5">
                  <span className="block text-xs font-semibold text-zinc-700">
                    Project Category
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((opt) => {
                      const active = service === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setService(opt)}
                          className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-zinc-950 text-white border-zinc-950'
                              : 'bg-[#FAFAFA] text-zinc-700 border-zinc-200 hover:border-zinc-400'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timeline selector */}
                <div className="space-y-2">
                  <label htmlFor="project-timeline" className="block text-xs font-semibold text-zinc-700">
                    Target Timeline
                  </label>
                  <select
                    id="project-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-4 py-3 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                  >
                    {TIMELINE_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Brief textarea */}
                <div className="space-y-2">
                  <label htmlFor="project-brief" className="block text-xs font-semibold text-zinc-700">
                    Project Overview
                  </label>
                  <textarea
                    id="project-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Briefly describe your business, key goals, or any reference link..."
                    className="w-full px-4 py-3 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors resize-y"
                    required
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-600">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-zinc-500">
                    Direct studio response within 1 business day.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] active:scale-[0.99] transition-all duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Prepare Project Brief
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#2563EB]">
                    Brief Ready to Send
                  </p>
                  <h3 className="font-display text-2xl font-bold text-zinc-950">
                    Choose how you want to send your brief, {name}.
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    Your inquiry for <span className="font-semibold text-zinc-900">{service}</span> ({timeline})
                    is formatted and ready. Launch WhatsApp for the fastest response or send via email.
                  </p>
                </div>

                <div className="p-4 bg-[#FAFAFA] border border-zinc-200 rounded-xl text-sm text-zinc-700 whitespace-pre-line font-sans leading-relaxed">
                  {buildInquiryText()}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappDirectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <a
                    href={mailtoDirectLink}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-zinc-900 border border-zinc-300 rounded-lg hover:border-zinc-950 transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>

                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Directly</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-semibold text-zinc-500 hover:text-zinc-950 underline underline-offset-4 cursor-pointer"
                >
                  Edit project brief
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
