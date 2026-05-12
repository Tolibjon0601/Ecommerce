import { Filter } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';
import LoadingState from '../components/common/LoadingState';
import Pagination from '../components/common/Pagination';
import SidebarFilters from '../components/filters/SidebarFilters';
import ProductGrid from '../components/product/ProductGrid';
import { formatCategoryName, getDiscountedPrice } from '../lib/format';
import { t } from '../lib/i18n';
import { fetchCategories, fetchProducts } from '../services/api';
import { useCatalogStore } from '../store/catalogStore';
import { useLanguageStore } from '../store/languageStore';
import { Category, Product } from '../types/product';

const PRODUCTS_PER_PAGE = 12;
const CATALOG_FETCH_LIMIT = 100;

const sortProducts = (products: Product[], sortBy: string) => {
  const sortedProducts = [...products];

  if (sortBy === 'price-asc') {
    return sortedProducts.sort(
      (first, second) =>
        getDiscountedPrice(first.price, first.discountPercentage) -
        getDiscountedPrice(second.price, second.discountPercentage),
    );
  }

  if (sortBy === 'price-desc') {
    return sortedProducts.sort(
      (first, second) =>
        getDiscountedPrice(second.price, second.discountPercentage) -
        getDiscountedPrice(first.price, first.discountPercentage),
    );
  }

  if (sortBy === 'rating-desc') {
    return sortedProducts.sort((first, second) => second.rating - first.rating);
  }

  if (sortBy === 'discount-desc') {
    return sortedProducts.sort((first, second) => second.discountPercentage - first.discountPercentage);
  }

  return sortedProducts;
};

const CatalogPage = () => {
  const language = useLanguageStore((state) => state.language);
  const [searchParams, setSearchParams] = useSearchParams();
  const setSearch = useCatalogStore((state) => state.setSearch);
  const setSelectedCategory = useCatalogStore((state) => state.setSelectedCategory);
  const mobileFiltersOpen = useCatalogStore((state) => state.mobileFiltersOpen);
  const setMobileFiltersOpen = useCatalogStore((state) => state.setMobileFiltersOpen);

  const currentPage = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);
  const selectedCategory = searchParams.get('category') ?? 'all';
  const searchTerm = searchParams.get('search') ?? '';
  const sortBy = searchParams.get('sort') ?? 'featured';
  const minPrice = searchParams.get('minPrice') ?? '';
  const maxPrice = searchParams.get('maxPrice') ?? '';
  const minRating = searchParams.get('minRating') ?? '';
  const selectedBrand = searchParams.get('brand') ?? 'all';

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setSearch(searchTerm);
    setSelectedCategory(selectedCategory);
  }, [searchTerm, selectedCategory, setSearch, setSelectedCategory]);

  useEffect(() => {
    let active = true;

    const loadCategories = async () => {
      try {
        const categoryResponse = await fetchCategories();

        if (active) {
          setCategories(categoryResponse);
        }
      } catch (caughtError) {
        if (active) {
          setError(caughtError instanceof Error ? caughtError.message : 'Unable to load categories.');
        }
      }
    };

    void loadCategories();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetchProducts({
          limit: CATALOG_FETCH_LIMIT,
          skip: 0,
          category: selectedCategory,
          search: searchTerm,
        });

        if (!active) {
          return;
        }

        setAllProducts(response.products);
      } catch (caughtError) {
        if (active) {
          setError(caughtError instanceof Error ? caughtError.message : 'Unable to load products.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadProducts();

    return () => {
      active = false;
    };
  }, [selectedCategory, searchTerm]);

  const filteredProducts = useMemo(() => {
    const minimumPrice = Number(minPrice);
    const maximumPrice = Number(maxPrice);
    const minimumRating = Number(minRating);

    const filtered = allProducts.filter((product) => {
      const discountedPrice = getDiscountedPrice(product.price, product.discountPercentage);

      if (minPrice && Number.isFinite(minimumPrice) && discountedPrice < minimumPrice) {
        return false;
      }

      if (maxPrice && Number.isFinite(maximumPrice) && discountedPrice > maximumPrice) {
        return false;
      }

      if (minRating && Number.isFinite(minimumRating) && product.rating < minimumRating) {
        return false;
      }

      if (selectedBrand !== 'all' && (product.brand ?? 'Marketplace pick') !== selectedBrand) {
        return false;
      }

      return true;
    });

    return sortProducts(filtered, sortBy);
  }, [allProducts, maxPrice, minPrice, minRating, selectedBrand, sortBy]);

  const brands = useMemo(
    () =>
      Array.from(new Set(allProducts.map((product) => product.brand).filter((brand): brand is string => Boolean(brand)))).sort(),
    [allProducts],
  );

  const total = filteredProducts.length;
  const totalPages = Math.ceil(total / PRODUCTS_PER_PAGE);
  const products = filteredProducts.slice((currentPage - 1) * PRODUCTS_PER_PAGE, currentPage * PRODUCTS_PER_PAGE);

  const resultsLabel = useMemo(() => {
    if (searchTerm && selectedCategory !== 'all') {
      return `${t(language, 'showingSearchCategory')} "${searchTerm}" ${t(language, 'in')} ${formatCategoryName(selectedCategory).toLowerCase()}.`;
    }

    if (searchTerm) {
      return `${t(language, 'showingSearch')} "${searchTerm}".`;
    }

    if (selectedCategory !== 'all') {
      return `${t(language, 'showingCategory')} ${formatCategoryName(selectedCategory).toLowerCase()}.`;
    }

    return t(language, 'showingAll');
  }, [language, searchTerm, selectedCategory]);

  const updateParams = (updates: Record<string, string | null>) => {
    const nextParams = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (!value || value === 'all' || value === 'featured' || value === '0') {
        nextParams.delete(key);
        return;
      }

      nextParams.set(key, value);
    });

    if (!Object.prototype.hasOwnProperty.call(updates, 'page')) {
      nextParams.set('page', '1');
    }

    setSearchParams(nextParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (category: string) => {
    updateParams({ category, page: '1', brand: null });
    setMobileFiltersOpen(false);
  };

  const handleReset = () => {
    setSearch('');
    setSelectedCategory('all');
    setSearchParams({});
    setMobileFiltersOpen(false);
  };

  return (
    <section className="section-shell">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-600">{t(language, 'catalogEyebrow')}</p>
          <h1 className="page-title mt-2">{t(language, 'browseEveryProduct')}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">{resultsLabel}</p>
        </div>

        <button
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-amber-300 lg:hidden"
          onClick={() => setMobileFiltersOpen(true)}
          type="button"
        >
          <Filter className="h-4 w-4" />
          {t(language, 'openFilters')}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <SidebarFilters
            brands={brands}
            categories={categories}
            maxPrice={maxPrice}
            minPrice={minPrice}
            minRating={minRating}
            onCategoryChange={handleCategoryChange}
            onFilterChange={updateParams}
            onReset={handleReset}
            searchTerm={searchTerm}
            selectedBrand={selectedBrand}
            selectedCategory={selectedCategory}
            sortBy={sortBy}
          />
        </aside>

        <div>
          <div className="surface-card mb-5 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <p className="text-sm font-semibold text-slate-700">
              {loading ? t(language, 'loadingProducts') : `${total} ${t(language, 'resultsAvailable')}`}
            </p>
            <p className="text-sm text-slate-500">
              {t(language, 'page')} {Math.min(currentPage, Math.max(totalPages, 1))}
            </p>
          </div>

          {loading ? <LoadingState cards={8} /> : null}

          {!loading && error ? (
            <EmptyState
              actionLabel={t(language, 'backHome')}
              actionTo="/"
              description={error}
              title={t(language, 'catalogUnavailable')}
            />
          ) : null}

          {!loading && !error && products.length === 0 ? (
            <EmptyState
              actionLabel={t(language, 'resetFilters')}
              actionTo="/products"
              description={t(language, 'noMatchingProductsDescription')}
              title={t(language, 'noMatchingProducts')}
            />
          ) : null}

          {!loading && !error && products.length > 0 ? (
            <>
              <ProductGrid products={products} />
              <Pagination
                currentPage={currentPage}
                onPageChange={(page) => updateParams({ page: page.toString() })}
                totalPages={totalPages}
              />
            </>
          ) : null}
        </div>
      </div>

      {mobileFiltersOpen ? (
        <div className="fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-sm lg:hidden">
          <div className="ml-auto h-full w-full max-w-sm overflow-y-auto p-4">
            <SidebarFilters
              brands={brands}
              categories={categories}
              maxPrice={maxPrice}
              minPrice={minPrice}
              minRating={minRating}
              onCategoryChange={handleCategoryChange}
              onClose={() => setMobileFiltersOpen(false)}
              onFilterChange={updateParams}
              onReset={handleReset}
              searchTerm={searchTerm}
              selectedBrand={selectedBrand}
              selectedCategory={selectedCategory}
              sortBy={sortBy}
            />
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default CatalogPage;
