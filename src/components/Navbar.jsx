import { useEffect, useRef, useState } from 'react';
import { FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/logo_fav.png';
import { CONTACT_PATH, navigation } from '../content/site';

const isGroupActive = (group, pathname) =>
  group.links.some(({ to }) => pathname === to || pathname.startsWith(`${to}/`));

const Navbar = () => {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);
  const headerRef = useRef(null);

  const closeAll = () => {
    setMenuOpen(false);
    setOpenGroup(null);
  };

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key !== 'Escape') return;
      // Return focus to the control that owns the menu being closed.
      const active = document.activeElement;
      if (headerRef.current?.contains(active)) {
        const groupToggle = active.closest('.nav-group')?.querySelector('.nav-group-toggle');
        const menuToggle = headerRef.current.querySelector('.menu-toggle');
        (menuToggle?.offsetParent ? menuToggle : groupToggle)?.focus();
      }
      closeAll();
    };
    const handleOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) closeAll();
    };
    const desktop = window.matchMedia('(min-width: 901px)');

    window.addEventListener('keydown', handleKey);
    document.addEventListener('pointerdown', handleOutside);
    desktop.addEventListener('change', closeAll);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', handleOutside);
      desktop.removeEventListener('change', closeAll);
    };
  }, []);

  const handleBlur = (event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeAll();
  };

  // Desktop only: collapsing a mobile group mid-tap would shift the next target away.
  const handleGroupBlur = (event) => {
    if (menuOpen || !event.relatedTarget) return;
    if (!event.currentTarget.contains(event.relatedTarget)) setOpenGroup(null);
  };

  return (
    <header className="nav-bar glass-panel" ref={headerRef} onBlur={handleBlur}>
      <Link to="/" className="nav-brand" onClick={closeAll}>
        <img src={logo} alt="" className="nav-logo" />
        <span className="brand-text">
          <span className="brand-name">Moderna Themis Juris</span>
        </span>
      </Link>
      <nav
        className={`nav-links ${menuOpen ? 'open' : ''}`}
        id="site-navigation"
        aria-label="Main"
      >
        {navigation.map((item) => {
          if (!item.links) {
            // NavLink ignores the hash, so a section link would look active on all of "/".
            const ItemLink = item.to.includes('#') ? Link : NavLink;
            return (
              <ItemLink key={item.to} to={item.to} className="nav-link" onClick={closeAll}>
                {item.label}
              </ItemLink>
            );
          }

          const isOpen = openGroup === item.id;
          return (
            <div key={item.id} className="nav-group" onBlur={handleGroupBlur}>
              <button
                type="button"
                className={`nav-link nav-group-toggle ${isGroupActive(item, pathname) ? 'active' : ''}`}
                aria-expanded={isOpen}
                aria-controls={`nav-${item.id}`}
                onClick={() => setOpenGroup(isOpen ? null : item.id)}
              >
                {item.label}
                <FiChevronDown className="nav-chevron" aria-hidden="true" />
              </button>
              <ul
                id={`nav-${item.id}`}
                className={`nav-panel ${item.wide ? 'nav-panel-wide' : ''}`}
                hidden={!isOpen}
              >
                {item.links.map((link) => (
                  <li key={link.to}>
                    <NavLink to={link.to} end={link.end} className="nav-panel-link" onClick={closeAll}>
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
        <Link className="nav-mobile-cta" to={CONTACT_PATH} onClick={closeAll}>
          Contact
        </Link>
      </nav>
      <div className="nav-actions">
        <Link className="nav-cta nav-cta-desktop" to={CONTACT_PATH} onClick={closeAll}>
          Contact
        </Link>
        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          aria-label="Toggle navigation menu"
          aria-controls="site-navigation"
          aria-expanded={menuOpen}
          onClick={() => (menuOpen ? closeAll() : setMenuOpen(true))}
        >
          {menuOpen ? <FiX className="menu-icon" /> : <FiMenu className="menu-icon" />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
