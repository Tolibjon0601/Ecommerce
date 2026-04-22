import { useEffect, useMemo, useState } from 'react';
import SectionHeader from '../components/common/SectionHeader';
import CategoryShowcase from '../components/home/CategoryShowcase';
import HeroBanner from '../components/home/HeroBanner';
import PromoStrip from '../components/home/PromoStrip';
import LoadingState from '../components/common/LoadingState';
import ProductGrid from '../components/product/ProductGrid';
import ProductRail from '../components/product/ProductRail';
import { fetchCategories, fetchProducts, fetchProductsByCategory } from '../services/api';
import { Category, Product } from '../types/product';

interface HomePageState {
  featured: Product[];
  deals: Product[];
  recommended: Product[];
  categories: Category[];
  categorySections: Array<{ category: Category; products: Product[] }>;
}

const priorityCategories = ['smartphones', 'beauty', 'furniture', 'groceries', 'fragrances'];

const HomePage = () => {
  const [state, setState] = useState<HomePageState>({
    featured: [],
    deals: [],
    recommended: [],
    categories: [],
    categorySections: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadHomePage = async () => {
      try {
        setLoading(true);
        setError(null);

        const [productResponse, categories] = await Promise.all([
          fetchProducts({ limit: 30 }),
          fetchCategories(),
        ]);

        const featured = productResponse.products.slice(0, 4);
        const deals = [...productResponse.products]
          .sort((first, second) => second.discountPercentage - first.discountPercentage)
          .slice(0, 8);
        const recommended = [...productResponse.products]
          .sort((first, second) => second.rating - first.rating)
          .slice(0, 8);

        const selectedCategories = priorityCategories
          .map((slug) => categories.find((category) => category.slug === slug))
          .filter((category): category is Category => Boolean(category));

        const fallbackCategories = categories.filter(
          (category) => !selectedCategories.some((selected) => selected.slug === category.slug),
        );

        const categorySeed = [...selectedCategories, ...fallbackCategories].slice(0, 3);
        const categoryProducts = await Promise.all(
          categorySeed.map(async (category) => ({
            category,
            products: await fetchProductsByCategory(category.slug, 8),
          })),
        );

        if (!active) {
          return;
        }

        setState({
          featured,
          deals,
          recommended,
          categories,
          categorySections: categoryProducts,
        });
      } catch (caughtError) {
        if (!active) {
          return;
        }

        setError(caughtError instanceof Error ? caughtError.message : 'Unable to load the homepage.');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadHomePage();

    return () => {
      active = false;
    };
  }, []);

  const topCategories = useMemo(() => state.categories.slice(0, 4), [state.categories]);

  if (loading) {
    return (
      <div className="section-shell">
        <LoadingState cards={8} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="section-shell">
        <div className="surface-card p-8 text-center">
          <h1 className="page-title">Homepage unavailable</h1>
          <p className="mt-3 text-sm text-slate-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <HeroBanner featuredProducts={state.featured} />
      <PromoStrip />

      <section className="section-shell pt-0">
        <SectionHeader
          actionLabel="Open catalog"
          actionTo="/products"
          eyebrow="Discover"
          description="Jump into broad, high-traffic categories right from the homepage."
          title="Top shopping lanes"
        />
        <CategoryShowcase categories={topCategories} />
      </section>

      <section className="section-shell pt-0">
        <SectionHeader
          actionLabel="See all deals"
          actionTo="/products"
          eyebrow="Flash promo"
          description="Highest-discount products surfaced first for an Uzum-style deals lane."
          title="Hot discounts today"
        />
        <ProductRail products={state.deals} />
      </section>

      <section className="section-shell pt-0" id="recommendations">
        <SectionHeader
          actionLabel="Browse more"
          actionTo="/products"
          eyebrow="Personal picks"
          description="Top-rated products to create a homepage recommendation section."
          title="Recommended for you"
        />
        <ProductGrid products={state.recommended} />
      </section>

      {state.categorySections.map(({ category, products }) => (
        <section className="section-shell pt-0" key={category.slug}>
          <SectionHeader
            actionLabel={`Shop ${category.name}`}
            actionTo={`/products?category=${encodeURIComponent(category.slug)}`}
            eyebrow="Curated shelf"
            description={`A focused product section for ${category.name.toLowerCase()} shoppers.`}
            title={`${category.name} favorites`}
          />
          <ProductRail products={products} />
        </section>
      ))}
    </>
  );
};

export default HomePage;
