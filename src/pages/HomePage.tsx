import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  COMPANY_IMAGES,
  COMPANY_INFO,
  FEATURED_SERVICES,
  WHY_CHOOSE_US_ITEMS,
} from '../data/companyData';
import { OptimizedImage } from '../components/OptimizedImage';
import { ServiceIcon } from '../components/ServiceIcon';

export function HomePage() {
  const primaryPhone = COMPANY_INFO.phones[0];
  const secondaryPhone = COMPANY_INFO.phones[1];

  return (
    <div>
      {/* Hero Section featuring Promotional Banner */}
      <section
        aria-label="Company Hero Banner"
        className="bg-slate-50 border-b border-slate-200 py-8 sm:py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl overflow-hidden border border-slate-200 bg-[#0B1F3A] shadow-xl"
          >
            {/* Mobile view: 16:9 image stacked cleanly above copy */}
            <div className="md:hidden">
              <div className="aspect-video w-full overflow-hidden">
                <OptimizedImage
                  src={COMPANY_IMAGES.heroBanner}
                  alt="Modern residential estate development showcasing CM GLOBAL REALTORS LTD vision"
                  className="w-full h-full object-cover"
                  lazy={false}
                  fallbackTitle={COMPANY_INFO.name}
                />
              </div>
              <div className="p-6 sm:p-8 text-white space-y-5">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                    {COMPANY_INFO.name}
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                    {COMPANY_INFO.slogan}
                  </h1>
                  <p className="text-base text-slate-200 leading-relaxed">
                    {COMPANY_INFO.heroSupportText}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <Link
                    to="/services-contact"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/services-contact#contact"
                    className="min-h-[44px] inline-flex items-center justify-center px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                  >
                    Contact Us
                  </Link>
                </div>

                <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-200">
                  <a
                    href={primaryPhone.telHref}
                    className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                    {primaryPhone.display}
                  </a>
                  <span className="text-slate-500" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={secondaryPhone.telHref}
                    className="hover:text-amber-300 transition-colors tabular-nums"
                  >
                    {secondaryPhone.display}
                  </a>
                  <span className="text-slate-500" aria-hidden="true">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                    {COMPANY_INFO.shortLocation}
                  </span>
                </div>
              </div>
            </div>

            {/* Tablet & Desktop view: True 16:9 Proportional Promotional Banner */}
            <div className="hidden md:block relative aspect-video w-full overflow-hidden">
              <OptimizedImage
                src={COMPANY_IMAGES.heroBanner}
                alt="CM GLOBAL REALTORS LTD promotional banner with contemporary property development imagery"
                className="w-full h-full object-cover"
                lazy={false}
                fallbackTitle={COMPANY_INFO.name}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/95 via-[#0B1F3A]/80 to-[#0B1F3A]/20"
              />

              <div className="absolute inset-0 flex flex-col justify-between p-10 lg:p-14 xl:p-16">
                <div className="flex items-center justify-between gap-6">
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
                    {COMPANY_INFO.name}
                  </div>
                  <div className="text-xs text-slate-200 flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                    <span>{COMPANY_INFO.shortLocation}</span>
                  </div>
                </div>

                <div className="max-w-2xl space-y-5">
                  <h1 className="font-display text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                    {COMPANY_INFO.slogan}
                  </h1>
                  <p className="text-lg lg:text-xl text-slate-100 leading-relaxed max-w-xl">
                    {COMPANY_INFO.heroSupportText}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      to="/services-contact"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Explore Our Services</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/services-contact#contact"
                      className="inline-flex items-center justify-center px-7 py-3.5 bg-white text-[#0B1F3A] hover:bg-slate-100 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                    >
                      Contact Us
                    </Link>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs lg:text-sm text-slate-200">
                  <a
                    href={primaryPhone.telHref}
                    className="inline-flex items-center gap-2 hover:text-amber-300 transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                    <span>{primaryPhone.display}</span>
                  </a>
                  <span className="text-white/30" aria-hidden="true">
                    /
                  </span>
                  <a
                    href={secondaryPhone.telHref}
                    className="inline-flex items-center gap-2 hover:text-amber-300 transition-colors tabular-nums"
                  >
                    <span>{secondaryPhone.display}</span>
                  </a>
                  <span className="text-white/30" aria-hidden="true">
                    /
                  </span>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="inline-flex items-center gap-2 hover:text-amber-300 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14532D]">
                  About {COMPANY_INFO.name}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] leading-tight">
                  Dependable Real Estate Stewardship &amp; Development
                </h2>
              </div>

              <div className="space-y-4 text-base text-slate-600 leading-relaxed">
                <p>
                  {COMPANY_INFO.name} is a Nigerian real estate, property management,
                  surveying, and property development company based in Ibusa, Delta
                  State. We work closely with homeowners, property investors, and
                  residential communities to protect physical assets and deliver
                  structured property solutions.
                </p>
                <p>
                  Whether managing an apartment complex, coordinating administrative
                  property operations, verifying land boundaries through surveying, or
                  guiding new property development, our focus remains clear: helping
                  clients move cleanly from vision to lasting value.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#14532D] transition-colors group"
                >
                  <span>Read Our Company Profile</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <span className="text-slate-300" aria-hidden="true">
                  |
                </span>
                <span className="text-sm text-slate-500">
                  Serving Ibusa, Delta State &amp; clients across Nigeria
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="space-y-3">
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-200">
                  <OptimizedImage
                    src={COMPANY_IMAGES.aboutArchitecture}
                    alt="Illustrative modern commercial and real estate building exterior"
                    className="w-full h-full object-cover"
                    fallbackTitle="Real Estate & Property Advisory"
                  />
                </div>
                <figcaption className="text-xs text-slate-500">
                  Illustrative architectural photography representing modern property
                  standards.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14532D]">
                Core Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Featured Property Services
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Structured property management, land surveying, real estate advisory,
                and organised development tailored to residential and multi-unit
                assets.
              </p>
            </div>
            <Link
              to="/services-contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#D97706] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All 9 Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-xl border border-slate-200 p-7 flex flex-col justify-between hover:border-[#0B1F3A]/30 transition-colors duration-200"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-[#0B1F3A]/5 text-[#0B1F3A] flex items-center justify-center">
                    <ServiceIcon name={service.iconName} className="w-6 h-6 text-[#14532D]" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <Link
                    to={`/services-contact?service=${encodeURIComponent(service.title)}#contact`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:text-[#D97706] transition-colors"
                  >
                    <span>Request Consultation</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14532D]">
                Why Choose Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] leading-tight">
                Built on Accountability &amp; Client Trust
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Property ownership and development require steady oversight, honest
                reporting, and attention to detail. Every engagement at{' '}
                {COMPANY_INFO.name} is structured to give clients clarity and peace
                of mind.
              </p>
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-200 mt-4">
                <OptimizedImage
                  src={COMPANY_IMAGES.apartmentCourtyard}
                  alt="Illustrative residential apartment courtyard showing well-maintained walkways and landscaping"
                  className="w-full h-full object-cover"
                  fallbackTitle="Residential & Complex Care"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
              {WHY_CHOOSE_US_ITEMS.map((item, idx) => (
                <div key={item.title} className="py-6 first:pt-2 last:pb-2 flex gap-5">
                  <span className="font-sans text-sm font-semibold text-[#D97706] tabular-nums pt-0.5 shrink-0">
                    0{idx + 1}.
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-bold text-[#0B1F3A] flex items-center gap-2">
                      <span>{item.title}</span>
                      <CheckCircle2
                        className="w-4 h-4 text-[#14532D] shrink-0"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 sm:py-20 bg-[#14532D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B1F3A] rounded-2xl border border-white/10 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                Ready to Discuss Your Property?
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Let&apos;s Help You Move From Vision to Value.
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Speak directly with {COMPANY_INFO.name} by phone or WhatsApp, or visit
                our office at {COMPANY_INFO.address}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
              <a
                href={primaryPhone.telHref}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">Call {primaryPhone.display}</span>
              </a>
              <a
                href={primaryPhone.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#14532D] hover:bg-[#166534] text-white border border-emerald-500/40 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
