import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { SEO } from '../components/SEO';
import { CTASection } from '../components/CTASection';
import { SmartImage } from '../components/SmartImage';
import { PRODUCT_ASSETS } from '../data/assets';
import { CATEGORIES } from '../data/categories';
import { COMPANY_CONFIG } from '../config/company';

const APPROACH_PRINCIPLES = [
  {
    number: '01',
    title: 'Understanding Your Printing Needs',
    description:
      'We understand your printing requirements, usage and budget to help identify suitable HP printers, plotters and printing solutions.',
  },
  {
    number: '02',
    title: 'Complete Printing Equipment & Supplies',
    description:
      'From HP DesignJet plotters and office printers to paper rolls, plotter sheets, ink cartridges and printheads, we provide products to support your printing requirements.',
  },
  {
    number: '03',
    title: 'Experience & Customer Support',
    description:
      'Our experienced team brings years of industry knowledge and customer-handling experience, with a focus on responsive assistance and dependable after-sales support.',
  },
];

export function About() {
  return (
    <>
      <SEO
        title="About Digital Global — Printing Solutions Supplier in New Delhi"
        description="Learn about Digital Global, a B2B printing solutions and equipment supplier based in Sant Nagar, East of Kailash, New Delhi, India."
      />

      {/* Page Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-slate-500 mb-2">About Digital Global</p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              15+ Years of Expertise in Professional Printing Solutions.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              With over 15 years of industry experience, Digital Global specialises in HP DesignJet large-format printers, A1/A0 plotters, scanners and multifunction printers. We also provide HP Care Packs, AMC solutions, ink cartridges, plotter paper rolls and sheets to businesses and institutions across Delhi-NCR and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* What Digital Global Does */}
      <section className="py-14 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              What We Do
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Digital Global serves businesses, architecture firms, engineering consultancies, corporate offices, colleges and universities, government departments, and commercial printing businesses.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              We specialise in HP DesignJet large-format printers, A1/A0 plotters, scanners and multifunction printers, along with HP Care Packs, AMC solutions, ink cartridges, plotter paper rolls and compatible sheets.
            </p>
            <div className="pt-2 flex items-center gap-2 text-sm text-slate-700 font-medium">
              <MapPin className="w-4 h-4 text-[#0066CC] shrink-0" aria-hidden="true" />
              <span>Serving customers across different locations in India</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SmartImage
                src={PRODUCT_ASSETS.heroStudio}
                alt="Professional large-format printing environment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Covered */}
      <section className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Product Categories We Cover
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Explore the core equipment and supply categories we assist businesses with.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${encodeURIComponent(cat.id)}`}
                className="group bg-white border border-slate-200 rounded-xl p-5 hover:border-[#0066CC] transition-colors flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-semibold text-slate-900 group-hover:text-[#0066CC] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#0066CC]">
                  <span>Browse</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Our Approach to Helping Businesses
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Every business has different printing requirements. With over 15 years of experience, we focus on understanding customer needs and providing suitable HP printing solutions, quality supplies and dependable support.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
              {APPROACH_PRINCIPLES.map((item) => (
                <div
                  key={item.number}
                  className="py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
                >
                  <span className="text-sm font-semibold text-[#0066CC] tabular-nums shrink-0">
                    {item.number}.
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
