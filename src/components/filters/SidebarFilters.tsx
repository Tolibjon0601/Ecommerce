import { SlidersHorizontal, X } from 'lucide-react';
import { formatCategoryName } from '../../lib/format';
import { t } from '../../lib/i18n';
import { ALL_CATEGORIES } from '../../store/catalogStore';
import { useLanguageStore } from '../../store/languageStore';
import { Category } from '../../types/product';

interface SidebarFiltersProps {
  categories: Category[];
  selectedCategory: string;
  searchTerm: string;
  sortBy: string;
  minPrice: string;
  maxPrice: string;
  minRating: string;
  selectedBrand: string;
  brands: string[];
  onCategoryChange: (category: string) => void;
  onFilterChange: (updates: Record<string, string | null>) => void;
  onReset: () => void;
  onClose?: () => void;
}

const SidebarFilters = ({
  categories,
  selectedCategory,
  searchTerm,
  sortBy,
  minPrice,
  maxPrice,
  minRating,
  selectedBrand,
  brands,
  onCategoryChange,
  onFilterChange,
  onReset,
  onClose,
}: SidebarFiltersProps) => {
  const language = useLanguageStore((state) => state.language);
  const categoryList = [
    { slug: ALL_CATEGORIES, name: t(language, 'allCategories') },
    ...categories.map((category) => ({
      slug: category.slug,
      name: category.name || formatCategoryName(category.slug),
    })),
  ];

  return (
    <div className="surface-card p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-600">{t(language, 'filters')}</p>
          <h2 className="mt-2 text-xl font-bold">{t(language, 'browseSmarter')}</h2>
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
          {t(language, 'currentSearch')}
        </div>
        <p className="mt-2 text-sm text-slate-600">{searchTerm ? `"${searchTerm}"` : t(language, 'noKeyword')}</p>
      </div>

      <div className="mt-6">
        <p className="text-sm font-bold text-slate-900">{t(language, 'categories')}</p>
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

      <div className="mt-6 space-y-4">
        <label className="block text-sm font-bold text-slate-900">
          {t(language, 'sortBy')}
          <select
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-amber-300"
            onChange={(event) => onFilterChange({ sort: event.target.value })}
            value={sortBy}
          >
            <option value="featured">{t(language, 'featured')}</option>
            <option value="price-asc">{t(language, 'priceLow')}</option>
            <option value="price-desc">{t(language, 'priceHigh')}</option>
            <option value="rating-desc">{t(language, 'ratingHigh')}</option>
            <option value="discount-desc">{t(language, 'discountHigh')}</option>
          </select>
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-bold text-slate-900">
            {t(language, 'minPrice')}
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-amber-300"
              min="0"
              onChange={(event) => onFilterChange({ minPrice: event.target.value })}
              type="number"
              value={minPrice}
            />
          </label>
          <label className="block text-sm font-bold text-slate-900">
            {t(language, 'maxPrice')}
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-amber-300"
              min="0"
              onChange={(event) => onFilterChange({ maxPrice: event.target.value })}
              type="number"
              value={maxPrice}
            />
          </label>
        </div>

        <label className="block text-sm font-bold text-slate-900">
          {t(language, 'minRating')}: {minRating || '0'}
          <input
            className="mt-2 w-full accent-slate-950"
            max="5"
            min="0"
            onChange={(event) => onFilterChange({ minRating: event.target.value })}
            step="0.5"
            type="range"
            value={minRating || '0'}
          />
        </label>

        <label className="block text-sm font-bold text-slate-900">
          {t(language, 'brand')}
          <select
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-amber-300"
            onChange={(event) => onFilterChange({ brand: event.target.value })}
            value={selectedBrand}
          >
            <option value="all">{t(language, 'allBrands')}</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button
        className="mt-6 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-amber-300 hover:text-slate-950"
        onClick={onReset}
        type="button"
      >
        {t(language, 'resetFilters')}
      </button>
    </div>
  );
};

export default SidebarFilters;
