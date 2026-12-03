import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Product } from '../data/products';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  onEnquire: (product: Product) => void;
}

export function ProductCard({ product, onEnquire }: ProductCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300">
      <Link
        to={`/products/${product.slug}`}
        className="block aspect-[4/3] bg-slate-100 overflow-hidden"
        aria-label={`View details for ${product.name}`}
      >
        <SmartImage
          src={product.image}
          alt={product.imageAlt}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          {/* Unboxed clean metadata line (zero pill boxes) */}
          <p className="text-xs font-medium text-slate-500">
            <span>{product.brand}</span>
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>
            <span>{product.categoryName}</span>
          </p>

          <h3 className="mt-1.5 text-lg font-semibold text-slate-900 tracking-tight">
            <Link
              to={`/products/${product.slug}`}
              className="hover:text-[#0066CC] transition-colors"
            >
              {product.name}
            </Link>
          </h3>

          <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => onEnquire(product)}
            className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-medium text-white bg-[#0F172A] hover:bg-[#0066CC] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066CC]"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  );
}
