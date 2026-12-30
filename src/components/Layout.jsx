import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import DisclaimerDialog from './DisclaimerDialog';
import Footer from './Footer';
import Navbar from './Navbar';
import ScrollToTop from './ScrollToTop';
import useReveal from './useReveal';

const CONSENT_KEY = 'mtj-disclaimer-accepted';
const DISCLAIMER_PATH = '/disclaimer';
// Legal pages stay readable before the disclaimer is accepted.
const UNGATED_PATHS = [DISCLAIMER_PATH, '/privacy-terms'];

const readConsent = () => {
  try {
    return localStorage.getItem(CONSENT_KEY) === 'yes';
  } catch {
    return false;
  }
};

const saveConsent = () => {
  try {
    localStorage.setItem(CONSENT_KEY, 'yes');
  } catch {
    // Storage is blocked: consent lasts until the page is reloaded.
  }
};

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const [accepted, setAccepted] = useState(readConsent);
  const mainRef = useRef(null);
  useReveal();
  const pathname = location.pathname.replace(/(.)\/+$/, '$1');
  const previousPath = useRef(pathname);
  const handledKey = useRef(null);

  const gated = !accepted && !UNGATED_PATHS.includes(pathname);
  const declined = !accepted && pathname === DISCLAIMER_PATH;

  useEffect(() => {
    if (handledKey.current === location.key) return;
    const isFirstLoad = handledKey.current === null;
    const pathChanged = previousPath.current !== pathname;
    handledKey.current = location.key;
    previousPath.current = pathname;

    const focus = (element) => !gated && element?.focus({ preventScroll: true });

    // Back/forward keeps the browser's restored scroll position.
    if (!isFirstLoad && navigationType === 'POP') {
      if (pathChanged) focus(mainRef.current);
      return;
    }

    const section = location.hash && document.getElementById(location.hash.slice(1));
    if (section) {
      const animate =
        !isFirstLoad &&
        !pathChanged &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.scrollIntoView({ behavior: animate ? 'smooth' : 'auto' });
      focus(section);
      // Late-loading fonts change text height above the section, also after a redirect.
      if (!animate) {
        document.fonts.ready.then(() => {
          if (handledKey.current === location.key) section.scrollIntoView();
        });
      }
    } else if (!isFirstLoad) {
      window.scrollTo(0, 0);
      if (pathChanged) focus(mainRef.current);
    }
  }, [location.key, location.hash, pathname, navigationType, gated]);

  const agree = () => {
    saveConsent();
    setAccepted(true);
    if (declined) navigate(location.state?.from ?? '/', { replace: true });
  };

  const decline = () => navigate(DISCLAIMER_PATH, { state: { from: pathname + location.hash } });

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {!declined && <Navbar key={pathname} />}
      <div className="backdrop" aria-hidden="true" />
      <div className="page">
        <main ref={mainRef} id="main" tabIndex={-1}>
          <Outlet context={{ declined, onAgree: agree }} />
        </main>
        {!declined && <Footer />}
      </div>
      <ScrollToTop />
      {gated && <DisclaimerDialog onAgree={agree} onDecline={decline} />}
    </div>
  );
};

export default Layout;
