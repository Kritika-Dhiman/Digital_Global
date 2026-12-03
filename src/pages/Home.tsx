import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Hero } from '../components/Hero';
import { CategoryCard } from '../components/CategoryCard';
import { BrandSection } from '../components/BrandSection';
import { CTASection } from '../components/CTASection';
import { FEATURED_CATEGORIES } from '../data/categories';
import { INDUSTRY_SOLUTIONS } from '../data/solutions';

const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Professional Printing Solutions',
    description:
      'A range of professional printers, HP plotters and large-format printing equipment for diverse business requirements.',
  },
  {
    number: '02',
    title: 'Solutions for Every Business Need',
    description:
      'Printing solutions for architects, engineers, offices, educational institutions and commercial printing environments.',
  },
  {
    number: '03',
    title: 'Printers & Genuine Supplies',
    description:
      'Explore printing equipment, inks, toners, cartridges, printheads and wide-format printing media. ',
  },
  {
    number: '04',
    title: 'Product Guidance & Assistance',
    description:
      'Get help understanding product features and choosing equipment suited to your printing requirements.',
  },
  {
    number: '05',
    title: 'After-Sales Service & Support',
    description:
      'Assistance with equipment installation, maintenance and technical support for your printing needs.',
  },
];

export function Home() {
  return (
    <>
      <SEO
        title="Digital Global — Professional Printing Solutions & Equipment | New Delhi"
        description="Digital Global supplies B2B printing solutions, large-format printers, plotters, office multifunction printers, media, consumables, and technical support in New Delhi."
      />

      <Hero />

      {/* Featured Product Categories */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Featured Product Categories
              </h2>
              <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
                Browse core hardware and supply categories tailored for technical studios, corporate
                offices, and commercial print environments.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066CC] hover:text-[#0052A3] whitespace-nowrap shrink-0"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Brands */}
      <BrandSection />

      {/* Why Choose Digital Global? */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Why Digital Global?
              </h2>
              <h3>Your Printing Needs. Our Expertise.</h3>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                We help businesses find the right printing equipment, plotters, consumables and professional printing solutions. From product selection to ongoing support, Digital Global makes business printing simpler.
              </p>
              <div className="mt-6">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066CC] hover:text-[#0052A3]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.number}
                  className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
                >
                  <span className="text-sm font-semibold text-[#0066CC] tabular-nums shrink-0">
                    {item.number}.
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solutions by Industry */}
      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Solutions by Industry
              </h2>
              <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
                Different sectors require different media formats, print speeds, and maintenance
                structures. Explore typical equipment alignments by industry.
              </p>
            </div>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066CC] hover:text-[#0052A3] whitespace-nowrap shrink-0"
            >
              <span>All Industry Solutions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_SOLUTIONS.map((sol) => (
              <div
                key={sol.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <p className="text-xs font-semibold text-[#0066CC] tabular-nums">
                    {sol.number}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold text-slate-900 tracking-tight">
                    {sol.industry}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{sol.summary}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    to={`/solutions#${sol.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-800 hover:text-[#0066CC] transition-colors"
                  >
                    <span>Explore Sector Setup</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
