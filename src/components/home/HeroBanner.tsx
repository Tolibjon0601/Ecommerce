import { ArrowRight, Clock3, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../../types/product';
import { formatPrice, getDiscountedPrice } from '../../lib/format';

interface HeroBannerProps {
  featuredProducts: Product[];
}

const servicePoints = [
  { icon: Truck, label: 'Fast delivery' },
  { icon: ShieldCheck, label: 'Trusted quality' },
  { icon: Clock3, label: 'Fresh deals daily' },
];

const HeroBanner = ({ featuredProducts }: HeroBannerProps) => {
  const heroCards = featuredProducts.slice(0, 3);

  return (
    <section className="section-shell pt-2">
      <div className="grid gap-5 xl:grid-cols-[1.3fr_0.9fr]">
        <div className="gradient-border relative overflow-hidden rounded-[34px] bg-slate-950 px-6 py-8 text-white shadow-soft md:px-10 md:py-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,122,0,0.35),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(15,118,255,0.28),_transparent_30%)]" />
          <div className="relative z-10 max-w-2xl">
            <p className="mb-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-orange-200">
              Marketplace refresh
            </p>
            <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl">
              A modern daily-shopping homepage inspired by Uzum Market.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-200 md:text-base">
              Browse public DummyJSON products in a clean storefront with dynamic sections, promotional cards,
              category discovery, and a cart that stays with you.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-50"
                to="/products"
              >
                Shop the catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
                href="#recommendations"
              >
                View recommendations
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {servicePoints.map(({ icon: Icon, label }) => (
                <div className="rounded-3xl bg-white/10 px-4 py-4 backdrop-blur-sm" key={label}>
                  <Icon className="h-5 w-5 text-orange-300" />
                  <p className="mt-3 text-sm font-semibold text-slate-100">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
          {heroCards.map((product, index) => (
            <Link
              className="surface-card group relative overflow-hidden p-4 transition hover:-translate-y-1"
              key={product.id}
              to={`/product/${product.id}`}
            >
              <div
                className={`absolute inset-0 opacity-90 ${
                  index === 0
                    ? 'bg-gradient-to-br from-amber-100 via-orange-50 to-white'
                    : index === 1
                      ? 'bg-gradient-to-br from-sky-100 via-white to-cyan-50'
                      : 'bg-gradient-to-br from-rose-100 via-white to-orange-50'
                }`}
              />
              <div className="relative z-10 flex items-center gap-4">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-white p-3 shadow-sm">
                  <img alt={product.title} className="h-full w-full object-contain" src={product.thumbnail} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Daily pick</p>
                  <h2 className="mt-2 line-clamp-2 text-base font-bold text-slate-950">{product.title}</h2>
                  <p className="mt-2 text-sm font-semibold text-rose-500">
                    Save {Math.round(product.discountPercentage)}%
                  </p>
                  <p className="mt-1 text-lg font-bold text-slate-950">
                    {formatPrice(getDiscountedPrice(product.price, product.discountPercentage))}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
