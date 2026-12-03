import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SEO } from '../components/SEO';
import { CTASection } from '../components/CTASection';
import { INDUSTRY_SOLUTIONS } from '../data/solutions';
import { CATEGORIES } from '../data/categories';

export function Solutions() {
  return (
    <>
      <SEO
        title="Printing Solutions by Industry — Digital Global | New Delhi"
        description="Explore tailored printing equipment and workflow recommendations for Architecture & Engineering, Education, Corporate Offices, Government, Advertising, and Print Providers."
      />

      {/* Page Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs font-medium text-slate-500 mb-2">
            PRINTING SOLUTIONS FOR EVERY INDUSTRY
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            The Right Printing Solutions for Your Business.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Discover professional printers, large-format plotters, printing supplies and equipment designed to meet the needs of different industries. Find the right solutions for your workplace and printing requirements.
          </p>
        </div>
      </section>

      {/* Industry Index Navigation */}
      <section className="bg-white border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2">
          {INDUSTRY_SOLUTIONS.map((sol) => (
            <a
              key={sol.id}
              href={`#${sol.id}`}
              className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap"
            >
              {sol.number}. {sol.industry}
            </a>
          ))}
        </div>
      </section>

      {/* Industry Detail Blocks */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-slate-200">
          {INDUSTRY_SOLUTIONS.map((sol) => {
            const matchedCategories = CATEGORIES.filter((cat) =>
              sol.suggestedCategoryIds.includes(cat.id)
            );

            return (
              <article
                key={sol.id}
                id={sol.id}
                className="py-12 first:pt-2 last:pb-4 scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
              >
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-sm font-semibold text-[#0066CC] tabular-nums">{sol.number}</p>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    {sol.industry}
                  </h2>
                  <p className="text-base text-slate-700 font-medium leading-relaxed">
                    {sol.summary}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">{sol.challenges}</p>
                </div>

                <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      Recommended Equipment &amp; Support Scope
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {sol.recommendedSolutions.map((rec) => (
                        <li
                          key={rec}
                          className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-[#0066CC] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      {matchedCategories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/products?category=${encodeURIComponent(cat.id)}`}
                          className="text-xs font-medium text-[#0066CC] hover:text-[#0052A3] underline underline-offset-2"
                        >
                          {cat.shortName}
                        </Link>
                      ))}
                    </div>

                    <Link
                      to={`/contact?product=${encodeURIComponent(sol.industry + ' Printing Solution')}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 hover:text-[#0066CC] transition-colors whitespace-nowrap"
                    >
                      <span>Discuss This Solution</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CTASection />
    </>
  );
}
