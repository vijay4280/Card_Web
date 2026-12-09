import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FEATURED_WORK, WORK_FILTERS } from '../data/siteData';
import './FeaturedWorkSection.css';

const WORK_TO_FORM_CATEGORY = {
  'Corporate & Branded': 'Corporate & Branded',
  Promotional: 'Promotional Decks',
  'Souvenir & Collector': 'Souvenir & Collector Decks',
};

export function FeaturedWorkSection({
  enableFilter = true,
  limit = null,
  showViewAllLink = false,
}) {
  const [activeFilter, setActiveFilter] = useState('All');
  const navigate = useNavigate();

  const filtered =
    activeFilter === 'All'
      ? FEATURED_WORK
      : FEATURED_WORK.filter((project) => project.category === activeFilter);

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  const handleRequestSimilar = (workCategory, brandName) => {
    const formCategory =
      WORK_TO_FORM_CATEGORY[workCategory] || 'Custom / Other Enquiry';
    navigate(
      `/contact?category=${encodeURIComponent(formCategory)}&brand=${encodeURIComponent(
        brandName
      )}`
    );
  };

  return (
    <section id="work" className="section work-section">
      <div className="container">
        <div className="work-header">
          <div className="section-header work-header__text">
            <p className="section-eyebrow">Featured Work</p>
            <h2 className="section-title">
              Sample Decks Crafted for Recognizable Brands &amp; Stories.
            </h2>
            <p className="section-subtitle">
              Illustrative product mockups inspired by custom corporate, promotional,
              and collector deck formats manufactured for leading brands.
            </p>
          </div>

          {enableFilter ? (
            <div
              className="work-filters"
              role="group"
              aria-label="Filter featured projects by category"
            >
              {WORK_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isActive}
                    className={`work-filter-btn ${isActive ? 'work-filter-btn--active' : ''}`}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          ) : (
            showViewAllLink && (
              <Link to="/work" className="btn btn-outline work-view-all">
                <span>View All 6 Projects</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            )
          )}
        </div>

        <div className="work-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="work-card">
              <div className="work-card__media">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="work-card__image"
                  loading="eager"
                />
                <span className="work-card__badge">{project.category}</span>
              </div>

              <div className="work-card__body">
                <p className="work-card__brand">{project.brand}</p>
                <h3 className="work-card__title">{project.title}</h3>
                <p className="work-card__summary">{project.summary}</p>

                <button
                  type="button"
                  className="work-card__cta"
                  onClick={() => handleRequestSimilar(project.category, project.brand)}
                >
                  <span>Enquire for a similar deck</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="work-disclaimer">
          Note: Product imagery shown above consists of illustrative showcase mockups
          matched to each brand category and deck style.
        </p>
      </div>
    </section>
  );
}
