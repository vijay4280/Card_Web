import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SuitIcon } from './SuitIcon';
import { NAV_LINKS, PRODUCT_CATEGORIES } from '../data/siteData';
import './Navbar.css';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const hoverTimerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isCategoriesActive =
    location.pathname === '/categories' ||
    location.pathname.startsWith('/categories/');

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
    setMobileCatOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    const onPointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  const handleMouseEnter = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimerRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 140);
  };

  const handleCategorySelect = (categoryId) => {
    setDropdownOpen(false);
    setMenuOpen(false);
    setMobileCatOpen(false);
    navigate(`/categories/${categoryId}`);
  };

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Link to="/" className="site-header__brand" aria-label="A India Print House home">
          <BrandLogo variant="dark" />
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          <ul className="site-nav__list">
            {NAV_LINKS.map((link) => {
              if (link.to === '/categories') {
                return (
                  <li
                    key={link.to}
                    ref={dropdownRef}
                    className="nav-dropdown"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      type="button"
                      className={`site-nav__link nav-dropdown__trigger ${
                        isCategoriesActive ? 'site-nav__link--active' : ''
                      }`}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      aria-controls="header-categories-menu"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        size={15}
                        aria-hidden="true"
                        className={`nav-dropdown__chevron ${
                          dropdownOpen ? 'nav-dropdown__chevron--open' : ''
                        }`}
                      />
                    </button>

                    <div
                      id="header-categories-menu"
                      className={`nav-dropdown__panel ${
                        dropdownOpen ? 'nav-dropdown__panel--open' : ''
                      }`}
                      hidden={!dropdownOpen}
                    >
                      <div className="nav-dropdown__header">
                        <span className="nav-dropdown__heading">Product Categories</span>
                        <Link
                          to="/categories"
                          className="nav-dropdown__all-link"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <span>View all</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>

                      <ul className="nav-dropdown__grid">
                        {PRODUCT_CATEGORIES.map((category) => (
                          <li key={category.id}>
                            <button
                              type="button"
                              className="nav-dropdown__item"
                              onClick={() => handleCategorySelect(category.id)}
                            >
                              <span
                                className={`nav-dropdown__suit nav-dropdown__suit--${category.suit}`}
                                aria-hidden="true"
                              >
                                <SuitIcon suit={category.suit} className="nav-dropdown__suit-svg" />
                              </span>
                              <span className="nav-dropdown__item-text">
                                <span className="nav-dropdown__item-title">{category.name}</span>
                                <span className="nav-dropdown__item-sub">{category.tagline}</span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              }

              return (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
          <Link to="/contact" className="btn btn-primary site-nav__cta">
            Get a Quote
          </Link>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation" className="container mobile-drawer__nav">
          <ul className="mobile-drawer__list">
            {NAV_LINKS.map((link) => {
              if (link.to === '/categories') {
                return (
                  <li key={link.to} className="mobile-accordion">
                    <button
                      type="button"
                      className={`mobile-drawer__link mobile-accordion__trigger ${
                        isCategoriesActive ? 'mobile-drawer__link--active' : ''
                      }`}
                      aria-expanded={mobileCatOpen}
                      aria-controls="mobile-categories-submenu"
                      onClick={() => setMobileCatOpen((prev) => !prev)}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`nav-dropdown__chevron ${
                          mobileCatOpen ? 'nav-dropdown__chevron--open' : ''
                        }`}
                      />
                    </button>

                    <div
                      id="mobile-categories-submenu"
                      className="mobile-accordion__panel"
                      hidden={!mobileCatOpen}
                    >
                      <Link
                        to="/categories"
                        className="mobile-accordion__all"
                        onClick={() => setMenuOpen(false)}
                      >
                        All Product Categories &rarr;
                      </Link>
                      {PRODUCT_CATEGORIES.map((category) => (
                        <button
                          key={category.id}
                          type="button"
                          className="mobile-accordion__item"
                          onClick={() => handleCategorySelect(category.id)}
                        >
                          {category.name}
                        </button>
                      ))}
                    </div>
                  </li>
                );
              }

              return (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
          <Link
            to="/contact"
            className="btn btn-primary mobile-drawer__cta"
            onClick={() => setMenuOpen(false)}
          >
            Request Custom Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
