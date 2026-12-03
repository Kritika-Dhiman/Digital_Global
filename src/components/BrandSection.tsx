import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const FEATURED_BRANDS = [
  {
    id: 'HP',
    name: 'HP Printing Systems',
    series: 'DesignJet Plotters · HP Latex · Commercial & Office Systems',
    description:
      'Explore technical CAD plotters, high-gamut graphics printers, and wide-format signage printers across the HP large-format portfolio.',
    filterParam: 'HP',
  },
  
];

export function BrandSection() {
  return (
    <section className="bg-slate-50 border-y border-slate-200 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Equipment Lines We Supply
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Digital Global supplies printing hardware, compatible media, and consumables across
            established enterprise technology brands, helping organisations match equipment to their
            workload.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {FEATURED_BRANDS.map((brand) => (
            <div
              key={brand.id}
              className="bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between transition-shadow duration-200 hover:shadow-sm"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">{brand.series}</p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                  {brand.name}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {brand.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100">
                <Link
                  to={`/products?brand=${encodeURIComponent(brand.filterParam)}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#0066CC] hover:text-[#0052A3] transition-colors whitespace-nowrap"
                >
                  <span>Browse {brand.id} Catalogue Entries</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-500 leading-relaxed">
          Note: All brand names and product series mentioned are the trademarks of their respective
          owners and are listed here as illustrative equipment lines supplied and supported by Digital
          Global.
        </p>
      </div>
    </section>
  );
}
