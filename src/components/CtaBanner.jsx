import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './CtaBanner.css';

export function CtaBanner({
  eyebrow = 'Start Your Custom Deck',
  title = 'Planning a Branded Deck, Gift Edition, or Custom Card Game?',
  description = 'Share your preferred card category and packaging ideas with A India Print House. Our New Delhi team is ready to assist with your enquiry.',
  primaryLabel = 'Send an Enquiry',
  primaryTo = '/contact',
  secondaryLabel = 'Browse Categories',
  secondaryTo = '/categories',
}) {
  return (
    <section className="cta-banner">
      <div className="container">
        <div className="cta-banner__card">
          <div className="cta-banner__content">
            <p className="cta-banner__eyebrow">{eyebrow}</p>
            <h2 className="cta-banner__title">{title}</h2>
            <p className="cta-banner__desc">{description}</p>
          </div>
          <div className="cta-banner__actions">
            <Link to={primaryTo} className="btn btn-primary">
              <span>{primaryLabel}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            {secondaryLabel && secondaryTo && (
              <Link to={secondaryTo} className="btn btn-outline">
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
