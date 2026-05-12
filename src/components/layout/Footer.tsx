import { Link } from 'react-router-dom';
import { t } from '../../lib/i18n';
import { useLanguageStore } from '../../store/languageStore';

const Footer = () => {
  const language = useLanguageStore((state) => state.language);

  return (
    <footer className="section-shell pb-4 pt-10">
      <div className="glass-panel px-6 py-8 md:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.24em] text-amber-600">
              {t(language, 'brandName')}
            </p>
            <h2 className="text-2xl font-bold">{t(language, 'footerHeadline')}</h2>
        
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-600">
            <Link className="nav-link" to="/">
              {t(language, 'home')}
            </Link>
            <Link className="nav-link" to="/products">
              {t(language, 'catalog')}
            </Link>
            <Link className="nav-link" to="/wishlist">
              {t(language, 'wishlist')}
            </Link>
            <Link className="nav-link" to="/cart">
              {t(language, 'cart')}
            </Link>
            <a className="nav-link" href="https://dummyjson.com/products" rel="noreferrer" target="_blank">
              {t(language, 'apiSource')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
