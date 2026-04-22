import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="section-shell pb-4 pt-10">
      <div className="glass-panel px-6 py-8 md:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.24em] text-amber-600">
              Uzum-style storefront
            </p>
            <h2 className="text-2xl font-bold">Fast shopping flows, bold visuals, zero login friction.</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Built with React, TypeScript, Tailwind CSS, and Zustand on top of the public DummyJSON products API.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-600">
            <Link className="nav-link" to="/">
              Home
            </Link>
            <Link className="nav-link" to="/products">
              Catalog
            </Link>
            <Link className="nav-link" to="/cart">
              Cart
            </Link>
            <a className="nav-link" href="https://dummyjson.com/products" rel="noreferrer" target="_blank">
              API Source
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
