import { Link } from 'react-router-dom';
import { ABOUT_HIGHLIGHTS } from '../data/siteData';
import './AboutSection.css';

export function AboutSection({ isStandalonePage = false }) {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div className="about-story">
          <p className="section-eyebrow">About the Brand</p>
          <h2 className="section-title">
            Precision Card Printing Rooted in Indian Craftsmanship.
          </h2>
          <p className="about-lead">
            A India Print House is a New Delhi–based manufacturer specializing in customized
            playing cards, branded promotional decks, and specialty card games.
          </p>
          <p className="about-body">
            With multi-generational expertise in commercial printing and card finishing, our
            team works closely with corporate marketing teams, creative agencies, educators,
            hospitality brands, and game creators to turn original concepts into tactile,
            shelf-ready decks and packaging.
          </p>
          {isStandalonePage ? (
            <Link to="/contact" className="btn btn-primary about-cta">
              Start a Custom Order
            </Link>
          ) : (
            <Link to="/about" className="btn btn-outline about-cta">
              Read Our Craft Story
            </Link>
          )}
        </div>

        <div className="about-highlights">
          {ABOUT_HIGHLIGHTS.map((item) => (
            <article key={item.title} className="about-card">
              <span className="about-card__accent" aria-hidden="true" />
              <h3 className="about-card__title">{item.title}</h3>
              <p className="about-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
