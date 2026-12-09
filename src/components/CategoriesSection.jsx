import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/siteData';
import { SuitIcon } from './SuitIcon';
import './CategoriesSection.css';

export function CategoriesSection({ showIdealFor = false, showViewAllLink = false }) {
  const navigate = useNavigate();

  const handleEnquire = (categoryName) => {
    navigate(`/contact?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <section id="categories" className="section categories-section">
      <div className="container">
        <div className="categories-header">
          <div className="section-header categories-header__text">
            <p className="section-eyebrow">Product Categories</p>
            <h2 className="section-title">
              Decks Tailored for Every Format, Audience &amp; Occasion.
            </h2>
            <p className="section-subtitle">
              Explore our core custom playing card and specialty deck lines. Select any
              category below to pre-fill your enquiry.
            </p>
          </div>

          {showViewAllLink && (
            <Link to="/categories" className="btn btn-outline categories-header__link">
              <span>Explore Category Details</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="categories-grid">
          {PRODUCT_CATEGORIES.map((category) => (
            <article key={category.id} className="category-card">
              <div className="category-card__top">
                <span
                  className={`category-card__suit category-card__suit--${category.suit}`}
                  aria-hidden="true"
                >
                  <SuitIcon suit={category.suit} className="category-card__suit-svg" />
                </span>
                <span className="category-card__tag">Custom Run</span>
              </div>

              <h3 className="category-card__title">{category.name}</h3>
              <p className="category-card__tagline">{category.tagline}</p>
              <p className="category-card__desc">{category.description}</p>

              {showIdealFor && (
                <p className="category-card__ideal">
                  <strong>Ideal for:</strong> {category.idealFor}
                </p>
              )}

              <button
                type="button"
                className="category-card__action"
                onClick={() => handleEnquire(category.name)}
              >
                <span>Enquire about {category.name}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
