import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, MessageSquare } from 'lucide-react';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../config/company';
import { CATEGORIES } from '../data/categories';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Company Details */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066CC] rounded"
            >
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-md bg-white text-[#0F172A] flex items-center justify-center text-xs font-semibold tracking-tight"
              >
                DG
              </span>
              <span className="text-lg font-semibold tracking-tight text-white">
                {COMPANY_CONFIG.name}
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              B2B supplier of professional printing equipment, large-format plotters, office
              multifunction printers, media, consumables, and technical maintenance services in
              New Delhi.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {COMPANY_CONFIG.catalogueDisclaimer}
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-sm font-semibold text-white tracking-tight">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-slate-400 hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="text-slate-400 hover:text-white transition-colors">
                  Solutions
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-semibold text-white tracking-tight">Product Categories</h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat.id)}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-semibold text-white tracking-tight">Contact Information</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-2">
  {COMPANY_CONFIG.locations.map((location) => (
    <div key={location.id}>
      <strong>{location.name}: </strong>
      {location.address},  {location.city} {' '}
      , {location.locality}, {location.postalCode}, {location.country}
    </div>
  ))}
</div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={COMPANY_CONFIG.contact.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_CONFIG.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageSquare
                  className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Business Enquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {COMPANY_CONFIG.name}. All rights reserved. {COMPANY_CONFIG.locationShort}.
          </p>
          <div className="flex items-center gap-5">
            <span className="text-slate-500">Social profiles (configurable):</span>
            <Link to="/contact" className="hover:text-white transition-colors">
              LinkedIn
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Instagram
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Facebook
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
