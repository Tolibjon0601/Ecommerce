import { Minus, Plus, Trash2 } from 'lucide-react';
import EmptyState from '../components/common/EmptyState';
import CartSummary from '../components/cart/CartSummary';
import { formatPrice, getDiscountedPrice } from '../lib/format';
import { t } from '../lib/i18n';
import { selectCartCount, selectCartSubtotal, useCartStore } from '../store/cartStore';
import { useLanguageStore } from '../store/languageStore';

const CartPage = () => {
  const language = useLanguageStore((state) => state.language);
  const items = useCartStore((state) => state.items);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const itemCount = useCartStore(selectCartCount);
  const subtotal = useCartStore(selectCartSubtotal);

  if (items.length === 0) {
    return (
      <div className="section-shell">
        <EmptyState
          actionLabel={t(language, 'startShopping')}
          actionTo="/products"
          description={t(language, 'noCartDescription')}
          title={t(language, 'noCartTitle')}
        />
      </div>
    );
  }

  return (
    <section className="section-shell">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-600">{t(language, 'cart')}</p>
          <h1 className="page-title mt-2">{t(language, 'reviewBasket')}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {t(language, 'cartDescription')}
          </p>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-rose-300 hover:text-rose-500"
          onClick={clearCart}
          type="button"
        >
          {t(language, 'clearCart')}
        </button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4">
          {items.map((item) => (
            <article className="surface-card flex flex-col gap-4 p-5 md:flex-row md:items-center" key={item.id}>
              <div className="flex h-32 w-full items-center justify-center rounded-[24px] bg-slate-50 p-4 md:w-36">
                <img alt={item.title} className="h-full w-full object-contain" src={item.thumbnail} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-500">{item.brand ?? 'Marketplace pick'}</p>
                <h2 className="mt-2 text-xl font-bold text-slate-950">{item.title}</h2>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <p className="text-lg font-bold text-slate-950">
                    {formatPrice(getDiscountedPrice(item.price, item.discountPercentage))}
                  </p>
                  <p className="text-sm text-slate-400 line-through">{formatPrice(item.price)}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2">
                  <button
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                    onClick={() => setQuantity(item.id, item.quantity - 1)}
                    type="button"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-8 text-center text-sm font-bold text-slate-950">{item.quantity}</span>
                  <button
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                    onClick={() => setQuantity(item.id, item.quantity + 1)}
                    type="button"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-rose-300 hover:text-rose-500"
                  onClick={() => removeItem(item.id)}
                  type="button"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <CartSummary itemCount={itemCount} subtotal={subtotal} />
      </div>
    </section>
  );
};

export default CartPage;
