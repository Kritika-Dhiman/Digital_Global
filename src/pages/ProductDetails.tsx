import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, MessageCircle, Info } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SmartImage } from '../components/SmartImage';
import { ProductCard } from '../components/ProductCard';
import { QuoteModal } from '../components/QuoteModal';
import { CTASection } from '../components/CTASection';
import { PRODUCTS, Product } from '../data/products';
import { buildWhatsAppUrl } from '../config/company';

export function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  if (!product) {
    return (
      <>
        <SEO
          title="Product Not Found — Digital Global"
          description="The requested product catalogue entry could not be found."
        />
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-2xl font-bold text-slate-900">Product Entry Not Found</h1>
            <p className="mt-3 text-base text-slate-600">
              The requested item is unavailable or has moved. Browse the full catalogue or contact
              Digital Global directly for specific equipment models.
            </p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <Link
                to="/products"
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-lg transition-colors"
              >
                Browse All Products
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2.5 text-sm font-medium text-slate-800 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const relatedProducts = PRODUCTS.filter((p) => product.relatedIds.includes(p.id));
  const whatsappMessage = `Hello Digital Global, I would like a product quote and technical datasheet for ${product.name}.`;

  return (
    <>
      <SEO
        title={`${product.name} — Digital Global | New Delhi`}
        description={product.shortDescription}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-[#0066CC] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Products</span>
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/products?category=${encodeURIComponent(product.categoryId)}`}
            className="hover:text-[#0066CC] transition-colors"
          >
            {product.categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 font-medium">{product.name}</span>
        </div>
      </div>

      {/* Main Product Module */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Large Product Image */}
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <SmartImage
                  src={product.image}
                  alt={product.imageAlt}
                  eager
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Product Overview & Contiguous Enquiry Actions */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  <span>{product.brand}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{product.categoryName}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{product.seriesLabel}</span>
                </p>

                <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  {product.name}
                </h1>

                <p className="mt-4 text-base text-slate-600 leading-relaxed">{product.overview}</p>
              </div>

              {/* Illustrative Notice */}
              <div className="flex items-start gap-2.5 p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-600">
                <Info className="w-4 h-4 text-[#0066CC] shrink-0 mt-0.5" aria-hidden="true" />
                <p>{product.illustrativeNote}</p>
              </div>

              {/* Primary & WhatsApp CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalProduct(product)}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0066CC]"
                >
                  Request Product Quote
                </button>

                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0066CC]"
                >
                  <MessageCircle className="w-4 h-4 text-slate-700" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Key Features & Applications */}
          <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">Key Capabilities</h2>
              <ul className="space-y-3">
                {product.keyFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                    <Check className="w-4 h-4 text-[#0066CC] shrink-0 mt-1" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Typical Applications
              </h2>
              <ul className="space-y-3">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                    <Check className="w-4 h-4 text-slate-500 shrink-0 mt-1" aria-hidden="true" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Configuration & Verified Reference Table */}
          <div className="mt-12 pt-12 border-t border-slate-200">
            <div className="max-w-3xl">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Configuration &amp; Reference Scope
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Because equipment requirements vary by print width, speed tier, and media type,
                verified technical specifications and pricing are provided for the specific model
                recommended during consultation.
              </p>

              <div className="mt-6 border border-slate-200 rounded-xl overflow-hidden">
                <dl className="divide-y divide-slate-200">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm bg-white even:bg-slate-50/60"
                    >
                      <dt className="font-medium text-slate-600">{spec.label}</dt>
                      <dd className="sm:col-span-2 font-medium text-slate-900">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16 pt-12 border-t border-slate-200">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Related Equipment &amp; Supplies
              </h2>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {relatedProducts.map((related) => (
                  <ProductCard
                    key={related.id}
                    product={related}
                    onEnquire={(item) => setModalProduct(item)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection productContext={product.name} />

      <QuoteModal product={modalProduct} onClose={() => setModalProduct(null)} />
    </>
  );
}
