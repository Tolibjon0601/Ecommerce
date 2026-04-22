import { SlidersHorizontal, X } from 'lucide-react';
import { formatCategoryName } from '../../lib/format';
import { ALL_CATEGORIES } from '../../store/catalogStore';
import { Category } from '../../types/product';

interface SidebarFiltersProps {
  categories: Category[];
  selectedCategory: string;
  searchTerm: string;
  onCategoryChange: (category: string) => void;
  onReset: () => void;
  onClose?: () => void;
}

const SidebarFilters = ({
  categories,
  selectedCategory,
  searchTerm,
  onCategoryChange,
  onReset,
  onClose,
}: SidebarFiltersProps) => {
  const categoryList = [
    { slug: ALL_CATEGORIES, name: 'All categories' },
    ...categories.map((category) => ({
      slug: category.slug,
      name: category.name || formatCategoryName(category.slug),
    })),
  ];

  return (
    <div className="surface-card p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-600">Filters</p>
          <h2 className="mt-2 text-xl font-bold">Browse smarter</h2>
        </div>

        {onClose ? (
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-amber-300 hover:text-slate-950"
            onClick={onClose}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <div className="mt-6 rounded-[22px] bg-slate-50 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <SlidersHorizontal className="h-4 w-4 text-amber-600" />
          Current search
        </div>
        <p className="mt-2 text-sm text-slate-600">{searchTerm ? `"${searchTerm}"` : 'No keyword applied yet.'}</p>
      </div>

      <div className="mt-6">
        <p className="text-sm font-bold text-slate-900">Categories</p>
        <div className="mt-3 space-y-2">
          {categoryList.map((category) => (
            <button
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                selectedCategory === category.slug
                  ? 'bg-slate-950 text-white'
                  : 'bg-slate-50 text-slate-700 hover:bg-amber-50 hover:text-slate-950'
              }`}
              key={category.slug}
              onClick={() => onCategoryChange(category.slug)}
              type="button"
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <button
        className="mt-6 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-amber-300 hover:text-slate-950"
        onClick={onReset}
        type="button"
      >
        Reset filters
      </button>
    </div>
  );
};

export default SidebarFilters;
