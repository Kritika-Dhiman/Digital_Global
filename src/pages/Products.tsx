import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, Info } from 'lucide-react';
import { SEO } from '../components/SEO';
import { ProductCard } from '../components/ProductCard';
import { QuoteModal } from '../components/QuoteModal';
import { CTASection } from '../components/CTASection';
import { PRODUCTS, Product, BrandName } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { COMPANY_CONFIG } from '../config/company';

type SortOption = 'featured' | 'name-asc' | 'name-desc' | 'brand';

const BRAND_OPTIONS: Array<'All' | BrandName> = [
  'All',
  'HP',
  'Konica Minolta',
  'Multi-Brand & Supplies',
];

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialBrand = searchParams.get('brand') || 'All';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeProductForQuote, setActiveProductForQuote] = useState<Product | null>(null);

  useEffect(() => {
    const catParam = searchParams.get('category') || 'all';
    const brandParam = searchParams.get('brand') || 'All';
    setSelectedCategory(catParam);
    setSelectedBrand(brandParam);
  }, [searchParams]);

  const updateFilters = (nextCategory: string, nextBrand: string) => {
    setSelectedCategory(nextCategory);
    setSelectedBrand(nextBrand);
    const params = new URLSearchParams();
    if (nextCategory !== 'all') params.set('category', nextCategory);
    if (nextBrand !== 'All') params.set('brand', nextBrand);
    setSearchParams(params, { replace: true });
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setSortBy('featured');
    updateFilters('all', 'All');
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      // Category filter: allow 'large-format-printers' to include all large-format/DesignJet/Latex lines for intuitive discovery
      const matchesCategory =
        selectedCategory === 'all' ||
        product.categoryId === selectedCategory ||
        (selectedCategory === 'large-format-printers' &&
          (product.categoryId === 'hp-designjet-plotters' ||
            product.categoryId === 'hp-latex-printers'));

      const matchesBrand = selectedBrand === 'All' || product.brand === selectedBrand;

      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.categoryName.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.applications.some((app) => app.toLowerCase().includes(query));

      return matchesCategory && matchesBrand && matchesSearch;
    });

    const sorted = [...filtered];
    if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === 'brand') {
      sorted.sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));
    }
    return sorted;
  }, [selectedCategory, selectedBrand, searchQuery, sortBy]);

  const activeCategoryName =
    selectedCategory === 'all'
      ? 'All Categories'
      : CATEGORIES.find((c) => c.id === selectedCategory)?.name || 'Selected Category';

  return (
    <>
      <SEO
        title="Products Catalogue — Digital Global | New Delhi"
        description="Browse large-format plotters, HP DesignJet, HP Latex, Konica Minolta bizhub office & production printers, media rolls, and consumables."
      />

      {/* Page Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-slate-500 mb-2">
              Digital Global Equipment &amp; Supplies Catalogue
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Printing Equipment &amp; Consumables
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Filter by category, equipment brand, or search by application to find suitable print
              systems and supplies for your organisation.
            </p>
          </div>

          {/* Illustrative Catalogue Notice */}
          <div className="mt-6 flex items-start gap-2.5 p-4 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-600 max-w-4xl">
            <Info className="w-4 h-4 text-[#0066CC] shrink-0 mt-0.5" aria-hidden="true" />
            <p>{COMPANY_CONFIG.catalogueDisclaimer}</p>
          </div>
        </div>
      </section>

      {/* Filter & Search Workspace */}
      <section className="py-10 lg:py-14 bg-white min-h-[55vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Controls Bar */}
          <div className="space-y-5 pb-8 border-b border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Search Input */}
              <div className="md:col-span-6 relative">
                <label htmlFor="product-search" className="sr-only">
                  Search products, series, or applications
                </label>
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="product-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by series, category, or use case (e.g. CAD, bizhub, ink)..."
                  className="w-full pl-10 pr-10 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Brand Filter Select */}
              <div className="md:col-span-3">
                <label htmlFor="brand-filter" className="sr-only">
                  Filter by Brand
                </label>
                <select
                  id="brand-filter"
                  value={selectedBrand}
                  onChange={(e) => updateFilters(selectedCategory, e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                >
                  {BRAND_OPTIONS.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand === 'All' ? 'All Brands' : `Brand: ${brand}`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Select */}
              <div className="md:col-span-3">
                <label htmlFor="sort-products" className="sr-only">
                  Sort Products
                </label>
                <select
                  id="sort-products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC] focus:border-[#0066CC]"
                >
                  <option value="featured">Sort: Featured Catalogue</option>
                  <option value="name-asc">Sort: Name (A–Z)</option>
                  <option value="name-desc">Sort: Name (Z–A)</option>
                  <option value="brand">Sort: By Brand</option>
                </select>
              </div>
            </div>

            {/* Category Interactive Filter Tabs */}
            <div
              role="group"
              aria-label="Filter by product category"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                onClick={() => updateFilters('all', selectedBrand)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === 'all'
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                All Categories
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => updateFilters(cat.id, selectedBrand)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === cat.id
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Active Result Summary */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <p className="tabular-nums">
                Showing <strong className="text-slate-900">{filteredProducts.length}</strong>{' '}
                {filteredProducts.length === 1 ? 'catalogue entry' : 'catalogue entries'} in{' '}
                <span className="text-slate-800 font-medium">{activeCategoryName}</span>
                {selectedBrand !== 'All' && (
                  <>
                    {' '}
                    · Brand: <span className="text-slate-800 font-medium">{selectedBrand}</span>
                  </>
                )}
              </p>

              {(selectedCategory !== 'all' || selectedBrand !== 'All' || searchQuery) && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs font-medium text-[#0066CC] hover:text-[#0052A3] underline underline-offset-2"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* Product Grid or Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center max-w-md mx-auto">
              <h2 className="text-lg font-semibold text-slate-900">No matching entries found</h2>
              <p className="mt-2 text-sm text-slate-600">
                Try clearing your search term or switching category and brand filters, or contact our
                team directly for specific model enquiries.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-6 px-5 py-2.5 text-sm font-medium text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-lg transition-colors"
              >
                Show All Catalogue Entries
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onEnquire={(item) => setActiveProductForQuote(item)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection />

      <QuoteModal
        product={activeProductForQuote}
        onClose={() => setActiveProductForQuote(null)}
      />
    </>
  );
}
