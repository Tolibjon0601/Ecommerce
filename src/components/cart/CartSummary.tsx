import { ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../lib/format';
import { t } from '../../lib/i18n';
import { useLanguageStore } from '../../store/languageStore';

interface CartSummaryProps {
  itemCount: number;
  subtotal: number;
}

const CartSummary = ({ itemCount, subtotal }: CartSummaryProps) => {
  const language = useLanguageStore((state) => state.language);
  const shipping = itemCount > 0 ? 0 : 0;
  const total = subtotal + shipping;

  return (
    <aside className="surface-card sticky top-28 p-6">
      <p className="text-sm font-bold uppercase tracking-[0.24em] text-amber-600">{t(language, 'orderSummary')}</p>
      <h2 className="mt-3 text-2xl font-bold">{t(language, 'readyForCheckout')}</h2>

      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>{t(language, 'items')}</span>
          <span className="font-semibold text-slate-950">{itemCount}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>{t(language, 'subtotal')}</span>
          <span className="font-semibold text-slate-950">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>{t(language, 'delivery')}</span>
          <span className="font-semibold text-emerald-600">{t(language, 'free')}</span>
        </div>
        <div className="border-t border-slate-200 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-600">{t(language, 'total')}</span>
            <span className="text-2xl font-bold text-slate-950">{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      <Link className="mt-6 block w-full rounded-2xl bg-slate-950 px-5 py-4 text-center text-sm font-semibold text-white transition hover:bg-slate-800" to="/checkout">
        {t(language, 'continueCheckout')}
      </Link>

      <div className="mt-6 space-y-3 rounded-[22px] bg-slate-50 p-4 text-sm text-slate-600">
        <div className="flex items-center gap-3">
          <Truck className="h-4 w-4 text-amber-600" />
          Free delivery preview for this demo storefront.
        </div>
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-4 w-4 text-amber-600" />
          Cart is persisted locally with Zustand.
        </div>
      </div>
    </aside>
  );
};

export default CartSummary;
