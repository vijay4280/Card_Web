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
              Explore our core custom playing card and specialty deck lines. Open any
              category page for full details or jump straight to an enquiry.
            </p>
          </div>

          {showViewAllLink && (
            <Link to="/categories" className="btn btn-outline categories-header__link">
              <span>View All Categories</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="categories-grid">
          {PRODUCT_CATEGORIES.map((category) => (
            <article
              key={category.id}
              id={`category-${category.id}`}
              className="category-card"
            >
              <Link
                to={`/categories/${category.id}`}
                className="category-card__media"
                aria-label={`View ${category.name} details`}
              >
                <img
                  src={category.image}
                  alt={category.imageAlt}
                  className="category-card__image"
                  loading="eager"
                />
                <span
                  className={`category-card__suit category-card__suit--${category.suit}`}
                  aria-hidden="true"
                >
                  <SuitIcon suit={category.suit} className="category-card__suit-svg" />
                </span>
                <span className="category-card__tag">Custom Run</span>
              </Link>

              <div className="category-card__body">
                <h3 className="category-card__title">
                  <Link
                    to={`/categories/${category.id}`}
                    className="category-card__title-link"
                  >
                    {category.name}
                  </Link>
                </h3>
                <p className="category-card__tagline">{category.tagline}</p>
                <p className="category-card__desc">{category.description}</p>

                {showIdealFor && (
                  <p className="category-card__ideal">
                    <strong>Ideal for:</strong> {category.idealFor}
                  </p>
                )}

                <div className="category-card__actions">
                  <Link
                    to={`/categories/${category.id}`}
                    className="category-card__detail-link"
                  >
                    <span>View Details</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    className="category-card__action"
                    onClick={() => handleEnquire(category.name)}
                  >
                    <span>Enquire</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
