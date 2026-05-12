import { Heart, Languages, Menu, Search, ShoppingCart, Sparkles } from 'lucide-react';
import { FormEvent, useEffect } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { t } from '../../lib/i18n';
import { selectCartCount, useCartStore } from '../../store/cartStore';
import { useCatalogStore } from '../../store/catalogStore';
import { useLanguageStore } from '../../store/languageStore';
import { useWishlistStore } from '../../store/wishlistStore';


const Navbar = () => {
  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
  const cartCount = useCartStore(selectCartCount);
  const wishlistCount = useWishlistStore((state) => state.items.length);
  const search = useCatalogStore((state) => state.search);
  const setSearch = useCatalogStore((state) => state.setSearch);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const routeSearch = location.pathname === '/products' ? searchParams.get('search') ?? '' : '';

  useEffect(() => {
    setSearch(routeSearch);
  }, [routeSearch, setSearch]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = search.trim();

    navigate(query ? `/products?search=${encodeURIComponent(query)}` : '/products');
  };

  return (
    <header className="sticky top-0 z-30 px-4 pb-4 pt-4 md:px-6 lg:px-8">
      <div className="shell">
        <div className="glass-panel overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-white/60 px-4 py-3 md:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-white shadow-lg shadow-orange-200">
                <Sparkles className="h-5 w-5" />
              </div>
              <Link className="min-w-0" to="/">
                <p className="font-display text-lg font-bold sm:text-xl">{t(language, 'brandName')}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{t(language, 'dailyDeals')}</p>
              </Link>
            </div>

            <nav className="hidden items-center gap-5 lg:flex">
              <Link className="nav-link" to="/">
                {t(language, 'home')}
              </Link>
              <Link className="nav-link" to="/products">
                {t(language, 'catalog')}
              </Link>
              <Link className="nav-link" to="/wishlist">
                {t(language, 'wishlist')}
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <button
                className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 transition hover:border-amber-300"
                onClick={toggleLanguage}
                type="button"
              >
                <Languages className="h-4 w-4" />
                {language.toUpperCase()}
              </button>
              <Link
                className="hidden h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-rose-300 sm:inline-flex"
                to="/wishlist"
              >
                <Heart className="h-4 w-4" />
                {wishlistCount}
              </Link>
              <Link
                className="inline-flex h-10 items-center gap-2 rounded-full bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800"
                to="/cart"
              >
                <ShoppingCart className="h-4 w-4" />
                {t(language, 'cart')}
                <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-white/15 px-2 py-1 text-xs">
                  {cartCount}
                </span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:px-6">
            <Link
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-amber-300 hover:text-slate-950 md:w-auto"
              to="/products"
            >
              <Menu className="h-4 w-4" />
              {t(language, 'categories')}
            </Link>

            <form className="relative flex-1" onSubmit={handleSubmit}>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-[22px] border border-slate-200 bg-white px-12 py-3 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t(language, 'searchPlaceholder')}
                value={search}
              />
            </form>

            
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
