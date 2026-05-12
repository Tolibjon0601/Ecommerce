import { Minus, Plus, ShieldCheck, ShoppingCart, Star, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';
import SectionHeader from '../components/common/SectionHeader';
import ProductRail from '../components/product/ProductRail';
import ProductGallery from '../components/product/ProductGallery';
import { formatCategoryName, formatPrice, formatRating, getDiscountedPrice } from '../lib/format';
import { t } from '../lib/i18n';
import { fetchProductById, fetchProductsByCategory } from '../services/api';
import { useCartStore } from '../store/cartStore';
import { useLanguageStore } from '../store/languageStore';
import { Product } from '../types/product';

const ProductDetailPage = () => {
  const language = useLanguageStore((state) => state.language);
  const { productId } = useParams();
  const numericProductId = Number(productId);
  const addItem = useCartStore((state) => state.addItem);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const quantityInCart = useCartStore(
    (state) => state.items.find((item) => item.id === numericProductId)?.quantity ?? 0,
  );

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadProduct = async () => {
      if (!Number.isFinite(numericProductId)) {
        setError('Invalid product id.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const currentProduct = await fetchProductById(numericProductId);
        const related = await fetchProductsByCategory(currentProduct.category, 8);

        if (!active) {
          return;
        }

        setProduct(currentProduct);
        setRelatedProducts(related.filter((item) => item.id !== currentProduct.id));
      } catch (caughtError) {
        if (active) {
          setError(caughtError instanceof Error ? caughtError.message : 'Unable to load the product.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadProduct();

    return () => {
      active = false;
    };
  }, [numericProductId]);

  if (loading) {
    return (
      <div className="section-shell">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="surface-card h-[560px] animate-pulse bg-slate-100" />
          <div className="surface-card h-[560px] animate-pulse bg-slate-100" />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="section-shell">
        <EmptyState
          actionLabel="Browse catalog"
          actionTo="/products"
          description={error ?? 'The product could not be found.'}
          title="Product unavailable"
        />
      </div>
    );
  }

  const discountedPrice = getDiscountedPrice(product.price, product.discountPercentage);

  return (
    <>
      <section className="section-shell">
        <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <ProductGallery images={product.images.length ? product.images : [product.thumbnail]} title={product.title} />

          <div className="surface-card p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-amber-600">
              <span>{product.category}</span>
              <span className="rounded-full bg-amber-50 px-3 py-2 normal-case tracking-normal text-amber-700">
                {product.availabilityStatus ?? 'In stock'}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold md:text-4xl">{product.title}</h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-2 font-semibold text-amber-700">
                <Star className="h-4 w-4 fill-current" />
                {formatRating(product.rating)} rating
              </span>
              <span>{product.brand ?? 'Marketplace pick'}</span>
              <span>{product.stock} in stock</span>
            </div>

            <p className="mt-6 text-sm leading-7 text-slate-600">{product.description}</p>

            <div className="mt-8 grid gap-4 rounded-[28px] bg-slate-50 p-5 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold text-slate-500">Promo price</p>
                <p className="mt-2 text-4xl font-bold text-slate-950">{formatPrice(discountedPrice)}</p>
                <p className="mt-2 text-sm text-slate-400 line-through">{formatPrice(product.price)}</p>
              </div>
              <div className="rounded-[24px] bg-white p-4">
                <p className="text-sm font-semibold text-slate-500">You save</p>
                <p className="mt-2 text-2xl font-bold text-rose-500">
                  {Math.round(product.discountPercentage)}% off
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Minimum order: {product.minimumOrderQuantity ?? 1} item
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
                onClick={() => addItem(product)}
                type="button"
              >
                <ShoppingCart className="h-4 w-4" />
                {t(language, 'addToCart')}
              </button>

              {quantityInCart > 0 ? (
                <div className="inline-flex items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                  <button
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                    onClick={() => setQuantity(product.id, quantityInCart - 1)}
                    type="button"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-8 text-center text-sm font-bold text-slate-950">{quantityInCart}</span>
                  <button
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                    onClick={() => setQuantity(product.id, quantityInCart + 1)}
                    type="button"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-[24px] bg-amber-50 p-4">
                <div className="flex items-center gap-3 text-sm font-semibold text-amber-900">
                  <Truck className="h-4 w-4" />
                  Shipping
                </div>
                <p className="mt-2 text-sm leading-6 text-amber-900/80">
                  {product.shippingInformation ?? 'Standard shipping available within 3-5 business days.'}
                </p>
              </div>
              <div className="rounded-[24px] bg-sky-50 p-4">
                <div className="flex items-center gap-3 text-sm font-semibold text-sky-900">
                  <ShieldCheck className="h-4 w-4" />
                  Warranty & returns
                </div>
                <p className="mt-2 text-sm leading-6 text-sky-900/80">
                  {product.warrantyInformation ?? product.returnPolicy ?? 'Store-backed support on this item.'}
                </p>
              </div>
            </div>

            {product.reviews?.length ? (
              <div className="mt-8 border-t border-slate-200 pt-8">
                <h2 className="text-xl font-bold">Customer reviews</h2>
                <div className="mt-4 space-y-4">
                  {product.reviews.slice(0, 3).map((review) => (
                    <div className="rounded-[22px] bg-slate-50 p-4" key={`${review.reviewerEmail}-${review.date}`}>
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-semibold text-slate-950">{review.reviewerName}</p>
                        <span className="text-sm font-semibold text-amber-700">{review.rating}/5</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {relatedProducts.length ? (
        <section className="section-shell pt-0">
          <SectionHeader
            actionLabel="See category"
            actionTo={`/products?category=${encodeURIComponent(product.category)}`}
            eyebrow="More to explore"
            description="Related products from the same category to continue the browsing loop."
            title={`More in ${formatCategoryName(product.category)}`}
          />
          <ProductRail products={relatedProducts} />
        </section>
      ) : null}
    </>
  );
};

export default ProductDetailPage;
