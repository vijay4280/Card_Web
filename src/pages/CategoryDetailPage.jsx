import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { SuitIcon } from '../components/SuitIcon';
import { PRODUCT_CATEGORIES } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFoundPage } from './NotFoundPage';
import './CategoryDetailPage.css';

export function CategoryDetailPage() {
  const { categoryId } = useParams();
  const category = PRODUCT_CATEGORIES.find((item) => item.id === categoryId);

  usePageMeta(
    category
      ? `${category.name} | A India Print House`
      : 'Category Not Found | A India Print House',
    category
      ? `${category.name}: ${category.description}`
      : 'Explore custom playing card categories by A India Print House.'
  );

  if (!category) {
    return <NotFoundPage />;
  }

  const otherCategories = PRODUCT_CATEGORIES.filter(
    (item) => item.id !== category.id
  );

  return (
    <>
      <PageHeader
        eyebrow="Product Category"
        title={category.name}
        description={category.tagline}
        currentLabel={category.name}
        parentLink={{ label: 'Categories', to: '/categories' }}
      />

      <section className="section category-detail">
        <div className="container category-detail__grid">
          <div className="category-detail__main">
            <div className="category-detail__badge-row">
              <span
                className={`category-detail__suit category-detail__suit--${category.suit}`}
                aria-hidden="true"
              >
                <SuitIcon suit={category.suit} className="category-detail__suit-svg" />
              </span>
              <span className="category-detail__ideal">
                <strong>Ideal for:</strong> {category.idealFor}
              </span>
            </div>

            <h2 className="category-detail__heading">Overview &amp; Capabilities</h2>
            <p className="category-detail__overview">{category.overview}</p>
            <p className="category-detail__desc">{category.description}</p>

            <div className="category-detail__columns">
              <div className="category-detail__panel">
                <h3 className="category-detail__subheading">Customization Options</h3>
                <ul className="category-detail__list">
                  {category.customizations.map((item) => (
                    <li key={item} className="category-detail__list-item">
                      <CheckCircle2 size={17} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="category-detail__panel">
                <h3 className="category-detail__subheading">Common Applications</h3>
                <ul className="category-detail__list">
                  {category.useCases.map((item) => (
                    <li key={item} className="category-detail__list-item">
                      <CheckCircle2 size={17} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="category-detail__actions">
              <Link
                to={`/contact?category=${encodeURIComponent(category.name)}`}
                className="btn btn-primary"
              >
                <span>Request Quote for {category.name}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/categories" className="btn btn-outline">
                All Categories
              </Link>
            </div>
          </div>

          <aside className="category-detail__aside">
            <div className="category-detail__media-card">
              <img
                src={category.image}
                alt={category.imageAlt}
                className="category-detail__image"
                loading="eager"
              />
              <p className="category-detail__caption">
                Illustrative deck showcase representing {category.name}.
              </p>
            </div>

            <div className="category-switcher">
              <h3 className="category-switcher__title">Explore Other Categories</h3>
              <ul className="category-switcher__list">
                {otherCategories.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/categories/${item.id}`}
                      className="category-switcher__link"
                    >
                      <span>{item.name}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {category.gallery && category.gallery.length > 0 && (
        <section className="section category-gallery-section">
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">Visual Gallery</p>
              <h2 className="section-title">
                {category.name} — Deck &amp; Packaging Inspiration
              </h2>
              <p className="section-subtitle">
                Illustrative mockups highlighting card finishes, print detailing, and
                custom packaging formats suited for {category.name.toLowerCase()}.
              </p>
            </div>

            <div className="category-gallery-grid">
              {category.gallery.map((photo) => (
                <figure key={photo.caption} className="category-gallery-card">
                  <div className="category-gallery-card__media">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="category-gallery-card__image"
                      loading="eager"
                    />
                  </div>
                  <figcaption className="category-gallery-card__caption">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner
        title={`Ready to Start Your ${category.name} Project?`}
        primaryTo={`/contact?category=${encodeURIComponent(category.name)}`}
        primaryLabel={`Enquire About ${category.name}`}
        secondaryLabel="View Sample Work"
        secondaryTo="/work"
      />
    </>
  );
}
