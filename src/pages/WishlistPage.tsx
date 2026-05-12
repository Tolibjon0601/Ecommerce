import EmptyState from '../components/common/EmptyState';
import ProductGrid from '../components/product/ProductGrid';
import { t } from '../lib/i18n';
import { useLanguageStore } from '../store/languageStore';
import { useWishlistStore } from '../store/wishlistStore';
import { Product } from '../types/product';

const WishlistPage = () => {
  const language = useLanguageStore((state) => state.language);
  const items = useWishlistStore((state) => state.items);

  if (items.length === 0) {
    return (
      <div className="section-shell">
        <EmptyState
          actionLabel={t(language, 'startShopping')}
          actionTo="/products"
          description={t(language, 'noWishlistDescription')}
          title={t(language, 'noWishlistTitle')}
        />
      </div>
    );
  }

  return (
    <section className="section-shell">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-600">
          {t(language, 'wishlist')}
        </p>
        <h1 className="page-title mt-2">{t(language, 'savedProducts')}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          {t(language, 'savedProductsDescription')}
        </p>
      </div>

      <ProductGrid products={items as Product[]} />
    </section>
  );
};

export default WishlistPage;
