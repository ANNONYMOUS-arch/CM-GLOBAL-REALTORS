import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ALL_SERVICES, COMPANY_IMAGES, COMPANY_INFO } from '../data/companyData';
import { OfficeMap } from '../components/OfficeMap';
import { OptimizedImage } from '../components/OptimizedImage';
import { ServiceIcon } from '../components/ServiceIcon';

interface EnquiryFormState {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  serviceRequired: string;
  message: string;
}

interface EnquiryFormErrors {
  fullName?: string;
  phoneNumber?: string;
  emailAddress?: string;
  serviceRequired?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  'Administrative Property Management',
  'Apartment Complex Management',
  'Condominium Complex Management',
  'Home Management',
  'Homeowner Association Management',
  'Real Estate Services',
  'Property Surveying',
  'Property Management',
  'Property Development',
  'General Enquiry',
];

function normalizeServiceOption(param: string | null): string {
  if (!param) return SERVICE_OPTIONS[0];
  if (param === 'Administrative Management of Property') {
    return 'Administrative Property Management';
  }
  const exactMatch = SERVICE_OPTIONS.find(
    (option) => option.toLowerCase() === param.toLowerCase()
  );
  return exactMatch ?? SERVICE_OPTIONS[0];
}

export function ServicesContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = normalizeServiceOption(searchParams.get('service'));

  const [formData, setFormData] = useState<EnquiryFormState>({
    fullName: '',
    phoneNumber: '',
    emailAddress: '',
    serviceRequired: initialService,
    message: '',
  });

  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [preparedEnquiryText, setPreparedEnquiryText] = useState<string | null>(null);

  useEffect(() => {
    const paramService = searchParams.get('service');
    if (paramService) {
      setFormData((prev) => ({
        ...prev,
        serviceRequired: normalizeServiceOption(paramService),
      }));
    }
  }, [searchParams]);

  const validateForm = (values: EnquiryFormState): EnquiryFormErrors => {
    const nextErrors: EnquiryFormErrors = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const cleanedPhone = values.phoneNumber.replace(/[\s\-()]/g, '');
    if (!cleanedPhone || !/^\+?\d{10,15}$/.test(cleanedPhone)) {
      nextErrors.phoneNumber =
        'Please enter a valid phone number (e.g., 0806 884 6205).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.emailAddress.trim() || !emailRegex.test(values.emailAddress.trim())) {
      nextErrors.emailAddress = 'Please enter a valid email address.';
    }

    if (!values.serviceRequired.trim()) {
      nextErrors.serviceRequired = 'Please select the service you require.';
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message =
        'Please provide brief details about your enquiry (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof EnquiryFormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedEnquiryText) {
      setPreparedEnquiryText(null);
    }
  };

  const handleServiceSelectAndScroll = (serviceTitle: string) => {
    const normalized = normalizeServiceOption(serviceTitle);
    setFormData((prev) => ({ ...prev, serviceRequired: normalized }));
    setPreparedEnquiryText(null);
    const contactEl = document.getElementById('enquiry-form');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedEnquiryText(null);
      return;
    }

    setErrors({});

    const formattedText = [
      `Hello CM GLOBAL REALTORS LTD,`,
      ``,
      `I would like to make an enquiry:`,
      `Full Name: ${formData.fullName.trim()}`,
      `Phone Number: ${formData.phoneNumber.trim()}`,
      `Email Address: ${formData.emailAddress.trim()}`,
      `Service Required: ${formData.serviceRequired}`,
      `Message: ${formData.message.trim()}`,
    ].join('\n');

    setPreparedEnquiryText(formattedText);
  };

  const encodedMessage = preparedEnquiryText
    ? encodeURIComponent(preparedEnquiryText)
    : '';

  return (
    <div>
      {/* Services Introduction */}
      <section className="bg-[#0B1F3A] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                Complete Service Portfolio
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                Our Real Estate &amp; Property Services
              </h1>
              <p className="text-lg text-slate-200 leading-relaxed max-w-2xl">
                {COMPANY_INFO.name} provides nine integrated services spanning
                residential management, multi-unit building oversight, real estate
                advisory, surveying, and property development.
              </p>
              <div className="pt-2">
                <a
                  href="#contact"
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  <span>Go to Contact &amp; Enquiry Form</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/15">
                <OptimizedImage
                  src={COMPANY_IMAGES.landSurveying}
                  alt="Illustrative land surveying and property development planning"
                  className="w-full h-full object-cover"
                  lazy={false}
                  fallbackTitle="Real Estate & Property Services"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 9 Services Grid */}
      <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14532D]">
              What We Offer
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Nine Core Areas of Practice
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Select any service below to prepare an enquiry directly for our team in
              Ibusa, Delta State.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_SERVICES.map((service) => (
              <article
                key={service.id}
                className="bg-white rounded-xl border border-slate-200 p-7 flex flex-col justify-between hover:border-[#0B1F3A]/35 transition-colors duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-lg bg-[#0B1F3A]/5 flex items-center justify-center">
                      <ServiceIcon
                        name={service.iconName}
                        className="w-5 h-5 text-[#14532D]"
                      />
                    </div>
                    <span className="text-xs font-semibold text-[#D97706] tabular-nums">
                      {service.number}.
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.fullDescription}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleServiceSelectAndScroll(service.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#D97706] transition-colors cursor-pointer"
                  >
                    <span>Enquire About This Service</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section & Enquiry Form */}
      <section id="contact" className="py-16 sm:py-24 bg-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Direct Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14532D]">
                  Get in Touch
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                  Contact {COMPANY_INFO.name}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Reach our office directly by phone, WhatsApp, or email, or prepare
                  a structured service enquiry below.
                </p>
              </div>

              {/* Phone Numbers with Call & WhatsApp Buttons */}
              <div className="space-y-4">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Phone &amp; WhatsApp Lines
                </h3>
                <div className="space-y-4">
                  {COMPANY_INFO.phones.map((phone) => (
                    <div
                      key={phone.display}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-[#0B1F3A] tabular-nums">
                          {phone.display}
                        </span>
                        <span className="text-xs text-slate-500">{phone.label}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <a
                          href={phone.telHref}
                          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0B1F3A] hover:bg-[#132F54] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                        >
                          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Call Now</span>
                        </a>
                        <a
                          href={phone.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#14532D] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Email & Office Address */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#D97706]" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Email Address
                    </p>
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="text-base font-semibold text-[#0B1F3A] hover:text-[#14532D] transition-colors break-all"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#14532D]" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Office Address
                    </p>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Enquiry Form */}
            <div
              id="enquiry-form"
              className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm scroll-mt-20"
            >
              <div className="space-y-2 mb-7">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  Send a Service Enquiry
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Complete the form below to validate and prepare your message for
                  direct submission to CM GLOBAL REALTORS LTD via WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-[#0B1F3A]"
                    >
                      Full Name <span className="text-[#D97706]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      placeholder="Enter your full name"
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm text-[#0B1F3A] bg-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/30 ${
                        errors.fullName
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#0B1F3A]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        role="alert"
                        className="text-xs text-red-600 flex items-center gap-1.5 pt-0.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="phoneNumber"
                      className="block text-sm font-semibold text-[#0B1F3A]"
                    >
                      Phone Number <span className="text-[#D97706]">*</span>
                    </label>
                    <input
                      id="phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      required
                      value={formData.phoneNumber}
                      onChange={(e) => handleFieldChange('phoneNumber', e.target.value)}
                      aria-invalid={Boolean(errors.phoneNumber)}
                      placeholder="e.g. 0806 000 0000"
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm text-[#0B1F3A] bg-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/30 ${
                        errors.phoneNumber
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#0B1F3A]'
                      }`}
                    />
                    {errors.phoneNumber && (
                      <p
                        role="alert"
                        className="text-xs text-red-600 flex items-center gap-1.5 pt-0.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phoneNumber}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="emailAddress"
                      className="block text-sm font-semibold text-[#0B1F3A]"
                    >
                      Email Address <span className="text-[#D97706]">*</span>
                    </label>
                    <input
                      id="emailAddress"
                      name="emailAddress"
                      type="email"
                      required
                      value={formData.emailAddress}
                      onChange={(e) => handleFieldChange('emailAddress', e.target.value)}
                      aria-invalid={Boolean(errors.emailAddress)}
                      placeholder="you@example.com"
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm text-[#0B1F3A] bg-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/30 ${
                        errors.emailAddress
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#0B1F3A]'
                      }`}
                    />
                    {errors.emailAddress && (
                      <p
                        role="alert"
                        className="text-xs text-red-600 flex items-center gap-1.5 pt-0.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.emailAddress}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="serviceRequired"
                      className="block text-sm font-semibold text-[#0B1F3A]"
                    >
                      Service Required <span className="text-[#D97706]">*</span>
                    </label>
                    <select
                      id="serviceRequired"
                      name="serviceRequired"
                      value={formData.serviceRequired}
                      onChange={(e) =>
                        handleFieldChange('serviceRequired', e.target.value)
                      }
                      aria-invalid={Boolean(errors.serviceRequired)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm text-[#0B1F3A] bg-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/30 ${
                        errors.serviceRequired
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#0B1F3A]'
                      }`}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.serviceRequired && (
                      <p
                        role="alert"
                        className="text-xs text-red-600 flex items-center gap-1.5 pt-0.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.serviceRequired}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Message <span className="text-[#D97706]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Tell us about your property, location, or service requirements..."
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#0B1F3A] bg-white focus:outline-none focus:ring-2 focus:ring-[#D97706]/30 ${
                      errors.message
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#0B1F3A]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      role="alert"
                      className="text-xs text-red-600 flex items-center gap-1.5 pt-0.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Prepare WhatsApp Enquiry</span>
                  </button>
                  <span className="text-xs text-slate-500">
                    Enquiries are sent directly via WhatsApp (not stored in a database).
                  </span>
                </div>
              </form>

              {preparedEnquiryText && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-7 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 sm:p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h4 className="font-sans text-sm font-bold text-[#0B1F3A]">
                        Your WhatsApp Enquiry Is Ready
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600">
                        Choose an official CM GLOBAL REALTORS LTD WhatsApp line below
                        to open WhatsApp with your message pre-filled. No data is
                        saved on this website.
                      </p>
                    </div>
                  </div>

                  <pre className="text-xs text-slate-700 bg-white border border-emerald-200 rounded-lg p-3.5 whitespace-pre-wrap font-sans leading-relaxed">
                    {preparedEnquiryText}
                  </pre>

                  <div className="flex flex-col sm:flex-row gap-3">
                    {COMPANY_INFO.phones.map((phone) => (
                      <a
                        key={phone.whatsappNumber}
                        href={`https://wa.me/${phone.whatsappNumber}?text=${encodedMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#14532D] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="tabular-nums">
                          Send to {phone.display}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Interactive Google Maps Office Location */}
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14532D]">
                Office Location
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Find Us in Ibusa, Delta State
              </h3>
              <p className="text-sm sm:text-base text-slate-600">
                {COMPANY_INFO.address}
              </p>
            </div>

            <OfficeMap />
          </div>
        </div>
      </section>
    </div>
  );
}
