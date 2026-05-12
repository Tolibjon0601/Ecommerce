import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { t } from '../../lib/i18n';
import { formatPrice, formatRating, getDiscountedPrice } from '../../lib/format';
import { useCartStore } from '../../store/cartStore';
import { useLanguageStore } from '../../store/languageStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { Product } from '../../types/product';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

const ProductCard = ({ product, compact = false }: ProductCardProps) => {
  const language = useLanguageStore((state) => state.language);
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const isSaved = useWishlistStore((state) => state.isSaved(product.id));
  const quantityInCart = useCartStore(
    (state) => state.items.find((item) => item.id === product.id)?.quantity ?? 0,
  );

  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden p-4 transition hover:-translate-y-1">
      <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-slate-50 to-orange-50">
        <Link className="block" to={`/product/${product.id}`}>
          <img
            alt={product.title}
            className={`w-full object-contain transition duration-300 group-hover:scale-105 ${
              compact ? 'h-52 p-4' : 'h-64 p-5'
            }`}
            src={product.thumbnail}
          />
        </Link>

        <div className="absolute left-3 top-3 inline-flex rounded-full bg-rose-500 px-3 py-1 text-xs font-bold text-white">
          -{Math.round(product.discountPercentage)}%
        </div>
        <button
          aria-label={isSaved ? t(language, 'removeFromWishlist') : t(language, 'saveForLater')}
          className={`absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm transition hover:text-rose-500 ${
            isSaved ? 'text-rose-500' : 'text-slate-500'
          }`}
          onClick={() => toggleWishlist(product)}
          type="button"
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="mb-2 flex items-center justify-between gap-3 text-xs font-semibold text-slate-500">
          <span className="truncate">{product.brand ?? 'Marketplace pick'}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-amber-700">
            <Star className="h-3.5 w-3.5 fill-current" />
            {formatRating(product.rating)}
          </span>
        </div>

        <Link className="line-clamp-2 text-base font-bold text-slate-950 transition hover:text-orange-600" to={`/product/${product.id}`}>
          {product.title}
        </Link>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{product.description}</p>

        <div className="mt-4">
          <p className="text-xl font-bold text-slate-950">
            {formatPrice(getDiscountedPrice(product.price, product.discountPercentage))}
          </p>
          <p className="mt-1 text-sm font-medium text-slate-400 line-through">{formatPrice(product.price)}</p>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            onClick={() => addItem(product)}
            type="button"
          >
            <ShoppingCart className="h-4 w-4" />
            {t(language, 'addToCart')}
          </button>
          {quantityInCart > 0 ? (
            <span className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
              {t(language, 'inCart')}: {quantityInCart}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
