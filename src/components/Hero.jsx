import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import { HERO_MEDIA } from '../data/siteData';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <Sparkles size={15} aria-hidden="true" />
            <span>New Delhi • Bespoke Card Manufacturing</span>
          </p>

          <h1 className="hero__title">
            Custom Playing Cards Crafted to Carry Your Brand.
          </h1>

          <p className="hero__description">
            A India Print House manufactures tailored playing cards, promotional decks,
            corporate gift editions, and specialty card games—combining multi-generational
            Indian print craftsmanship with custom packaging.
          </p>

          <div className="hero__actions">
            <Link to="/contact" className="btn btn-primary">
              <span>Request Custom Quote</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/categories" className="btn btn-secondary-dark">
              <Layers size={18} aria-hidden="true" />
              <span>Explore Categories</span>
            </Link>
          </div>

          <ul className="hero__pillars" aria-label="Core capabilities">
            <li className="hero__pillar">Custom Card Faces &amp; Backs</li>
            <li className="hero__pillar">Tailored Tuck Boxes &amp; Sleeves</li>
            <li className="hero__pillar">Corporate &amp; Bulk Runs</li>
          </ul>
        </div>

        <div className="hero__media">
          <div className="hero__frame">
            <img
              src={HERO_MEDIA.src}
              alt={HERO_MEDIA.alt}
              className="hero__image"
              loading="eager"
            />
            <div className="hero__caption">
              <span className="hero__caption-badge">Illustrative Showcase</span>
              <p className="hero__caption-text">
                Bespoke deck artwork, textured card stock &amp; custom rigid packaging
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
