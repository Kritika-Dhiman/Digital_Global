import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCT_ASSETS } from '../data/assets';
import { SmartImage } from './SmartImage';
import { COMPANY_CONFIG } from '../config/company';


const CAPABILITY_STRIP = [
  {
    title: 'Large-Format Printers',
    detail: 'HP DesignJet plotters, wide-format printers and professional printing solutions',
  },
  {
    title: 'Office & Production Printers',
    detail: 'Professional office printers, multifunction devices and high-volume printing systems',
  },
  {
    title: 'Ink, Toner & Print Supplies',
    detail: 'Printer cartridges, inks, toners, printheads and plotter paper rolls and sheets',
  },
  {
    title: 'Service & Technical Support',
    detail: 'Printer installation, maintenance, AMC and technical assistance',
  },
];


export function Hero() {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
            <p className="text-xs font-medium tracking-wide text-slate-500 mb-4">
              {COMPANY_CONFIG.name} <span aria-hidden="true">·</span> {COMPANY_CONFIG.locationShort}
            </p>

            <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-slate-900 leading-[1.1] max-w-xl">
              Powering Businesses with Professional Printing Solutions.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              From advanced HP plotters and large-format printers to professional printing equipment and consumables, Digital Global brings the right printing solutions to your business.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0066CC]"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0066CC]"
              >
                Request a Quote
              </Link>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
              <SmartImage
                src={PRODUCT_ASSETS.heroStudio}
                alt="Large-format professional plotter printing architectural technical drawings in a modern studio"
                eager
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width Capabilities Strip below the Hero Split */}
        <div className="mt-10 lg:mt-14 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAPABILITY_STRIP.map((item) => (
            <div key={item.title} className="space-y-1">
              <h2 className="text-sm font-semibold text-slate-900">{item.title}</h2>
              <p className="text-sm text-slate-600 leading-snug">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
