import { Filter } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import EmptyState from '../components/common/EmptyState';
import LoadingState from '../components/common/LoadingState';
import Pagination from '../components/common/Pagination';
import SidebarFilters from '../components/filters/SidebarFilters';
import ProductGrid from '../components/product/ProductGrid';
import { formatCategoryName } from '../lib/format';
import { fetchCategories, fetchProducts } from '../services/api';
import { useCatalogStore } from '../store/catalogStore';
import { Category, Product } from '../types/product';
import { useSearchParams } from 'react-router-dom';

const PRODUCTS_PER_PAGE = 12;

const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const setSearch = useCatalogStore((state) => state.setSearch);
  const setSelectedCategory = useCatalogStore((state) => state.setSelectedCategory);
  const mobileFiltersOpen = useCatalogStore((state) => state.mobileFiltersOpen);
  const setMobileFiltersOpen = useCatalogStore((state) => state.setMobileFiltersOpen);

  const currentPage = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);
  const selectedCategory = searchParams.get('category') ?? 'all';
  const searchTerm = searchParams.get('search') ?? '';

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const totalPages = Math.ceil(total / PRODUCTS_PER_PAGE);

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
          limit: PRODUCTS_PER_PAGE,
          skip: (currentPage - 1) * PRODUCTS_PER_PAGE,
          category: selectedCategory,
          search: searchTerm,
        });

        if (!active) {
          return;
        }

        setProducts(response.products);
        setTotal(response.total);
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
  }, [currentPage, selectedCategory, searchTerm]);

  const resultsLabel = useMemo(() => {
    if (searchTerm && selectedCategory !== 'all') {
      return `Showing results for "${searchTerm}" in ${formatCategoryName(selectedCategory).toLowerCase()}.`;
    }

    if (searchTerm) {
      return `Showing matches for "${searchTerm}".`;
    }

    if (selectedCategory !== 'all') {
      return `Showing products in ${formatCategoryName(selectedCategory).toLowerCase()}.`;
    }

    return 'Showing products from all categories.';
  }, [searchTerm, selectedCategory]);

  const updateParams = (updates: Record<string, string | null>) => {
    const nextParams = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (!value || value === 'all') {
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
    updateParams({ category, page: '1' });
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
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-600">Catalog</p>
          <h1 className="page-title mt-2">Browse every product</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">{resultsLabel}</p>
        </div>

        <button
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-amber-300 lg:hidden"
          onClick={() => setMobileFiltersOpen(true)}
          type="button"
        >
          <Filter className="h-4 w-4" />
          Open filters
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <SidebarFilters
            categories={categories}
            onCategoryChange={handleCategoryChange}
            onReset={handleReset}
            searchTerm={searchTerm}
            selectedCategory={selectedCategory}
          />
        </aside>

        <div>
          <div className="surface-card mb-5 flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <p className="text-sm font-semibold text-slate-700">
              {loading ? 'Loading products...' : `${total} results available`}
            </p>
            <p className="text-sm text-slate-500">Page {Math.min(currentPage, Math.max(totalPages, 1))}</p>
          </div>

          {loading ? <LoadingState cards={8} /> : null}

          {!loading && error ? (
            <EmptyState
              actionLabel="Back home"
              actionTo="/"
              description={error}
              title="We couldn’t load the catalog"
            />
          ) : null}

          {!loading && !error && products.length === 0 ? (
            <EmptyState
              actionLabel="Reset filters"
              actionTo="/products"
              description="Try another keyword or category to see more products."
              title="No matching products"
            />
          ) : null}

          {!loading && !error && products.length > 0 ? (
            <>
              <ProductGrid products={products} />
              <Pagination currentPage={currentPage} onPageChange={(page) => updateParams({ page: page.toString() })} totalPages={totalPages} />
            </>
          ) : null}
        </div>
      </div>

      {mobileFiltersOpen ? (
        <div className="fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-sm lg:hidden">
          <div className="ml-auto h-full w-full max-w-sm p-4">
            <SidebarFilters
              categories={categories}
              onCategoryChange={handleCategoryChange}
              onClose={() => setMobileFiltersOpen(false)}
              onReset={handleReset}
              searchTerm={searchTerm}
              selectedCategory={selectedCategory}
            />
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default CatalogPage;
