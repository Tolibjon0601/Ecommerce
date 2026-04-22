import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';

const AppLayout = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden pb-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_top,_rgba(255,122,0,0.18),_transparent_55%)]" />
      <Navbar />
      <main className="relative z-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
