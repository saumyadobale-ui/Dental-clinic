import { Phone, MessageCircle, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppUrl } from '../config/clinic';
import { DENTAL_SERVICES } from '../data/clinicData';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${CLINIC_CONFIG.brandName}, I am visiting your website and would like to connect.`
  );

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-white"
            >
              {CLINIC_CONFIG.brandName}
            </a>
            <p className="mt-2 text-sm font-medium text-teal-300">
              {CLINIC_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              A modern, conversion-focused dental clinic demonstration website crafted by{' '}
              {CLINIC_CONFIG.portfolioAgency} for dental practices in Nagpur, Maharashtra.
            </p>

            {/* Social Placeholders */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#contact"
                aria-label="Instagram social link placeholder"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Facebook social link placeholder"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="LinkedIn social link placeholder"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#top" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#dentists" className="transition-colors hover:text-white">
                  Our Dentists
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-white">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#appointment" className="transition-colors hover:text-white">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Dental Services</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {DENTAL_SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left text-slate-300 transition-colors hover:text-white"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Contact Details</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span className="text-slate-400">
                  {CLINIC_CONFIG.city}, {CLINIC_CONFIG.state}, {CLINIC_CONFIG.country}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="font-medium text-white transition-colors hover:text-teal-300 tabular-nums"
                >
                  +91 {CLINIC_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-600 whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CLINIC_CONFIG.brandName}. Portfolio demonstration
            template by {CLINIC_CONFIG.portfolioAgency}.
          </p>
          <p>
            Fictional profiles, clinic hours, and sample reviews are placeholders for demo use.
          </p>
        </div>
      </div>
    </footer>
  );
}
