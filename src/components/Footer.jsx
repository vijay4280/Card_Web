import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { CONTACT_DETAILS, NAV_LINKS } from '../data/siteData';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/" aria-label="A India Print House home">
            <BrandLogo variant="light" />
          </Link>
          <p className="site-footer__tagline">
            Manufacturer of custom playing cards, corporate promotional decks,
            educational flashcards, and specialty card games in New Delhi, India.
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer navigation">
          <h2 className="site-footer__heading">Pages</h2>
          <ul className="site-footer__list">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="site-footer__link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__contact">
          <h2 className="site-footer__heading">Workshop</h2>
          <p className="site-footer__meta">{CONTACT_DETAILS.address}</p>
          <p className="site-footer__meta">
            <a href={`mailto:${CONTACT_DETAILS.email}`} className="site-footer__link">
              {CONTACT_DETAILS.email}
            </a>
          </p>
          <p className="site-footer__meta">
            <Link to="/contact" className="site-footer__link">
              Send an Online Enquiry &rarr;
            </Link>
          </p>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <p>
            &copy; {currentYear} {CONTACT_DETAILS.company}. All rights reserved.
          </p>
          <p>
            Inspired by{' '}
            <a
              href="https://www.aiphplayingcards.in"
              target="_blank"
              rel="noreferrer"
              className="site-footer__link"
            >
              www.aiphplayingcards.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
