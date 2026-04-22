import { ShieldCheck, Truck } from 'lucide-react';
import { formatPrice } from '../../lib/format';

interface CartSummaryProps {
  itemCount: number;
  subtotal: number;
}

const CartSummary = ({ itemCount, subtotal }: CartSummaryProps) => {
  const shipping = itemCount > 0 ? 0 : 0;
  const total = subtotal + shipping;

  return (
    <aside className="surface-card sticky top-28 p-6">
      <p className="text-sm font-bold uppercase tracking-[0.24em] text-amber-600">Order summary</p>
      <h2 className="mt-3 text-2xl font-bold">Ready for checkout</h2>

      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>Items</span>
          <span className="font-semibold text-slate-950">{itemCount}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>Subtotal</span>
          <span className="font-semibold text-slate-950">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>Delivery</span>
          <span className="font-semibold text-emerald-600">Free</span>
        </div>
        <div className="border-t border-slate-200 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-600">Total</span>
            <span className="text-2xl font-bold text-slate-950">{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      <button className="mt-6 w-full rounded-2xl bg-slate-950 px-5 py-4 text-sm font-semibold text-white transition hover:bg-slate-800" type="button">
        Continue to checkout
      </button>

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
