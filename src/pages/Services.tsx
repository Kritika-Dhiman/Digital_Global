import { Link } from 'react-router-dom';
import {
  Wrench,
  ShieldCheck,
  Settings,
  Headphones,
  Package,
  Compass,
  ArrowRight,
  Check,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { CTASection } from '../components/CTASection';
import { SERVICES, ServiceItem } from '../data/services';

const ICON_MAP: Record<ServiceItem['iconName'], typeof Wrench> = {
  Settings,
  Wrench,
  ShieldCheck,
  Headphones,
  Package,
  Compass,
};

export function Services() {
  return (
    <>
      <SEO
        title="Printing Services & Maintenance — Digital Global | New Delhi"
        description="Installation and setup, printer maintenance, Annual Maintenance Contracts (AMC), technical support, consumables supply, and equipment consultation."
      />

      {/* Page Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-medium text-slate-500 mb-2">
            PRINTING EQUIPMENT & CUSTOMER SUPPORT
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Complete Printing Solutions. Reliable Support.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Digital Global provides HP printing equipment, large-format plotters, paper rolls, plotter sheets and essential printing consumables for businesses and institutions. Get assistance in finding the right products for your printing requirements.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {SERVICES.map((service) => {
              const Icon = ICON_MAP[service.iconName];
              return (
                <article
                  key={service.id}
                  className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between hover:border-slate-300 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0F172A] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-slate-400 tabular-nums">
                        {service.number}
                      </span>
                    </div>

                    <h2 className="mt-5 text-lg font-semibold text-slate-900 tracking-tight">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-5 pt-5 border-t border-slate-100 space-y-2.5">
                      {service.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 leading-snug"
                        >
                          <Check
                            className="w-4 h-4 text-[#0066CC] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      to={`/contact?product=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066CC] hover:text-[#0052A3] transition-colors"
                    >
                      <span>Enquire About This Service</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        headline="Need Servicing or an Annual Maintenance Contract?"
        description="Share your printer model, location, and support requirements. Our team will review your setup and respond with a tailored service proposal."
      />
    </>
  );
}
