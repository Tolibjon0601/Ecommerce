import { FormEvent, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import CartSummary from '../components/cart/CartSummary';
import EmptyState from '../components/common/EmptyState';
import { formatPrice, getDiscountedPrice } from '../lib/format';
import { t } from '../lib/i18n';
import { selectCartCount, selectCartSubtotal, useCartStore } from '../store/cartStore';
import { useLanguageStore } from '../store/languageStore';

const CheckoutPage = () => {
  const language = useLanguageStore((state) => state.language);
  const items = useCartStore((state) => state.items);
  const itemCount = useCartStore(selectCartCount);
  const subtotal = useCartStore(selectCartSubtotal);
  const clearCart = useCartStore((state) => state.clearCart);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    clearCart();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="section-shell">
        <EmptyState
          actionLabel={t(language, 'backHome')}
          actionTo="/"
          description={t(language, 'orderPlacedDescription')}
          title={t(language, 'orderPlaced')}
        />
      </div>
    );
  }

  if (items.length === 0) {
    return <Navigate replace to="/cart" />;
  }

  return (
    <section className="section-shell">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-600">
          {t(language, 'checkout')}
        </p>
        <h1 className="page-title mt-2">{t(language, 'checkoutTitle')}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          {t(language, 'checkoutDescription')}
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <form className="surface-card p-6 md:p-8" onSubmit={handleSubmit}>
          <h2 className="text-2xl font-bold">{t(language, 'contactDetails')}</h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">
              {t(language, 'fullName')}
              <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-300 focus:ring-4 focus:ring-amber-100" required />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              {t(language, 'phone')}
              <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-300 focus:ring-4 focus:ring-amber-100" required type="tel" />
            </label>
            <label className="text-sm font-semibold text-slate-700 md:col-span-2">
              {t(language, 'address')}
              <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-300 focus:ring-4 focus:ring-amber-100" required />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              {t(language, 'city')}
              <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-300 focus:ring-4 focus:ring-amber-100" required />
            </label>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <fieldset className="rounded-[22px] bg-slate-50 p-4">
              <legend className="mb-3 text-sm font-bold text-slate-900">{t(language, 'deliveryMethod')}</legend>
              <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <input defaultChecked name="delivery" type="radio" />
                {t(language, 'standardDelivery')}
              </label>
              <label className="mt-3 flex items-center gap-3 text-sm font-semibold text-slate-700">
                <input name="delivery" type="radio" />
                {t(language, 'expressDelivery')}
              </label>
            </fieldset>

            <fieldset className="rounded-[22px] bg-slate-50 p-4">
              <legend className="mb-3 text-sm font-bold text-slate-900">{t(language, 'paymentMethod')}</legend>
              <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <input defaultChecked name="payment" type="radio" />
                {t(language, 'cashOnDelivery')}
              </label>
              <label className="mt-3 flex items-center gap-3 text-sm font-semibold text-slate-700">
                <input name="payment" type="radio" />
                {t(language, 'cardOnDelivery')}
              </label>
            </fieldset>
          </div>

          <div className="mt-8 rounded-[22px] bg-slate-50 p-4">
            <h3 className="text-lg font-bold">{t(language, 'items')}</h3>
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div className="flex items-center justify-between gap-4 text-sm" key={item.id}>
                  <span className="line-clamp-1 font-semibold text-slate-700">
                    {item.quantity} x {item.title}
                  </span>
                  <span className="font-bold text-slate-950">
                    {formatPrice(getDiscountedPrice(item.price, item.discountPercentage) * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="rounded-2xl bg-slate-950 px-5 py-4 text-sm font-semibold text-white transition hover:bg-slate-800" type="submit">
              {t(language, 'placeOrder')}
            </button>
            <Link className="rounded-2xl border border-slate-200 px-5 py-4 text-center text-sm font-semibold text-slate-700 transition hover:border-amber-300" to="/cart">
              {t(language, 'cart')}
            </Link>
          </div>
        </form>

        <CartSummary itemCount={itemCount} subtotal={subtotal} />
      </div>
    </section>
  );
};

export default CheckoutPage;
