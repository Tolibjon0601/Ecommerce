import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Category } from '../../types/product';

interface CategoryShowcaseProps {
  categories: Category[];
}

const palette = [
  'from-amber-100 via-white to-orange-50',
  'from-sky-100 via-white to-blue-50',
  'from-rose-100 via-white to-orange-50',
  'from-emerald-100 via-white to-lime-50',
];

const CategoryShowcase = ({ categories }: CategoryShowcaseProps) => {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {categories.map((category, index) => (
        <Link
          className={`surface-card group overflow-hidden bg-gradient-to-br p-5 transition hover:-translate-y-1 ${palette[index % palette.length]}`}
          key={category.slug}
          to={`/products?category=${encodeURIComponent(category.slug)}`}
        >
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">Category</p>
          <div className="mt-8 flex items-end justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">{category.name}</h3>
              <p className="mt-2 text-sm text-slate-600">Shop curated offers in this section.</p>
            </div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-white transition group-hover:translate-x-1">
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default CategoryShowcase;
