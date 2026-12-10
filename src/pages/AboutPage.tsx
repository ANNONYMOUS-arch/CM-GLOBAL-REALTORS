import { Link } from 'react-router-dom';
import { ArrowRight, Check, Compass, ShieldCheck, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { BrandLogo } from '../components/BrandLogo';
import { OptimizedImage } from '../components/OptimizedImage';
import { COMPANY_IMAGES, COMPANY_INFO, CORE_VALUES } from '../data/companyData';

export function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#0B1F3A] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-4"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              Company Profile
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              About {COMPANY_INFO.name}
            </h1>
            <p className="text-lg text-slate-200 leading-relaxed">
              Dedicated to real estate, property management, surveying, and property
              development — guiding clients from vision to enduring property value.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About the Company */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="pt-1">
                <BrandLogo variant="light" size="lg" />
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Focused on Reliable Property Solutions in Nigeria
              </h2>

              <div className="space-y-4 text-base text-slate-600 leading-relaxed">
                <p>
                  {COMPANY_INFO.name} operates from Ibusa, Delta State, providing
                  integrated services across real estate, property management,
                  surveying, and property development. We serve individual homeowners,
                  multi-unit residential landlords, condominium owners, and homeowner
                  associations.
                </p>
                <p>
                  Our practice brings together the administrative discipline needed for
                  ongoing property stewardship and the technical coordination required
                  for accurate land surveying and structured property development.
                </p>
                <p>
                  From our office at {COMPANY_INFO.address}, we work directly with
                  clients to ensure every asset entrusted to us receives attentive,
                  transparent, and accountable care.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="space-y-3">
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-200">
                  <OptimizedImage
                    src={COMPANY_IMAGES.aboutArchitecture}
                    alt="Illustrative contemporary corporate real estate office architecture"
                    className="w-full h-full object-cover"
                    fallbackTitle={COMPANY_INFO.name}
                  />
                </div>
                <figcaption className="text-xs text-slate-500">
                  Illustrative architectural exterior photography.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3">
              <div className="w-12 h-12 rounded-lg bg-[#14532D]/10 text-[#14532D] flex items-center justify-center">
                <Target className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
                Our Purpose
              </p>
              <h2 className="font-display text-3xl font-bold text-[#0B1F3A]">
                Our Mission
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="text-lg sm:text-xl text-[#0B1F3A] font-medium leading-relaxed">
                To deliver reliable, transparent, and professionally structured real
                estate, surveying, property management, and development services that
                protect our clients&apos; property interests and help them move from
                vision to lasting value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14532D]">
              Guiding Principles
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Our Core Values
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Every service we provide is anchored by five clear commitments to our
              clients and property stakeholders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((value, idx) => (
              <div
                key={value.title}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-7 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-[#D97706] tabular-nums">
                    0{idx + 1}
                  </span>
                  <ShieldCheck className="w-5 h-5 text-[#14532D]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  {value.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 sm:py-24 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                  How We Work
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Our Approach to Property &amp; Development
                </h2>
              </div>

              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#14532D] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold text-white">
                      Responsible Property Management
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      We maintain clear administrative records, proactive upkeep
                      coordination, and structured tenant and resident communication
                      for homes, apartment buildings, condominiums, and homeowner
                      associations.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#D97706] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Compass className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold text-white">
                      Organised Surveying &amp; Development
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      Sound real estate development starts with verified land
                      information. Our surveying and development coordination ensures
                      projects progress systematically from site assessment to
                      functional completion.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/15 text-amber-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold text-white">
                      Customer-Focused Service
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      Every client&apos;s property objectives are unique. We listen
                      carefully, communicate clearly, and align our administrative,
                      advisory, and technical efforts around your goals.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/services-contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  <span>Explore Our Full Service Scope</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <figure className="space-y-2">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/15">
                  <OptimizedImage
                    src={COMPANY_IMAGES.apartmentCourtyard}
                    alt="Illustrative residential apartment complex courtyard"
                    className="w-full h-full object-cover"
                    fallbackTitle="Property Management"
                  />
                </div>
                <figcaption className="text-xs text-slate-400">
                  Illustrative multi-unit residential complex.
                </figcaption>
              </figure>
              <figure className="space-y-2">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/15">
                  <OptimizedImage
                    src={COMPANY_IMAGES.landSurveying}
                    alt="Illustrative planned residential land plots and access roads"
                    className="w-full h-full object-cover"
                    fallbackTitle="Surveying & Development"
                  />
                </div>
                <figcaption className="text-xs text-slate-400">
                  Illustrative surveyed land planning view.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
