import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../data/companyData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F3A] text-slate-200 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] rounded-md"
            >
              <BrandLogo variant="dark" />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              {COMPANY_INFO.heroSupportText}
            </p>
            <div className="flex items-start gap-2.5 text-sm text-slate-300 pt-1">
              <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{COMPANY_INFO.address}</span>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-amber-300">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-slate-300 hover:text-white transition-colors inline-flex py-1"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-slate-300 hover:text-white transition-colors inline-flex py-1"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services-contact"
                  className="text-slate-300 hover:text-white transition-colors inline-flex py-1"
                >
                  Services &amp; Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/services-contact#contact"
                  className="text-slate-300 hover:text-white transition-colors inline-flex py-1"
                >
                  Enquiry Form
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-amber-300">
              Direct Contact
            </h3>
            <div className="space-y-3 text-sm">
              {COMPANY_INFO.phones.map((phone) => (
                <div key={phone.display} className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                  <a
                    href={phone.telHref}
                    className="text-slate-200 hover:text-white transition-colors tabular-nums"
                  >
                    {phone.display}
                  </a>
                  <span className="text-slate-500" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={phone.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-300 hover:text-emerald-200 transition-colors font-medium"
                  >
                    WhatsApp
                  </a>
                </div>
              ))}
              <div className="flex items-center gap-2.5 pt-1">
                <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="text-slate-200 hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="text-slate-400">{COMPANY_INFO.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
