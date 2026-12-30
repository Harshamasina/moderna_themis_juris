import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';
import ScrollToTop from './ScrollToTop';

const Layout = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    // Back/forward keeps the browser's restored scroll position.
    if (navigationType !== 'POP') window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, navigationType]);

  return (
    <div className="app-background">
      <div className="gradient-overlay" />
      <Navbar key={pathname} />
      <div className="page">
        <main ref={mainRef} tabIndex={-1} className="page-main">
          <Outlet />
        </main>
        <Footer />
      </div>
      <ScrollToTop />
    </div>
  );
};

export default Layout;
