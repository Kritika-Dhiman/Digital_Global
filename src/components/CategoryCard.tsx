import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Category } from '../data/categories';
import { SmartImage } from './SmartImage';

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300">
      <Link
        to={`/products?category=${encodeURIComponent(category.id)}`}
        className="block aspect-[4/3] bg-slate-100 overflow-hidden"
        aria-label={`Browse ${category.name}`}
      >
        <SmartImage
          src={category.image}
          alt={category.imageAlt}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 tracking-tight">
            {category.shortName}
          </h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
            {category.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100">
          <Link
            to={`/products?category=${encodeURIComponent(category.id)}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066CC] hover:text-[#0052A3] transition-colors whitespace-nowrap"
          >
            <span>Explore Products</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
