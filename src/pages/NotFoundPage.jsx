import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import './NotFoundPage.css';

export function NotFoundPage() {
  usePageMeta(
    'Page Not Found | A India Print House',
    'The page you are looking for could not be found on A India Print House.'
  );

  return (
    <section className="section not-found">
      <div className="container not-found__inner">
        <p className="section-eyebrow">404 Error</p>
        <h1 className="not-found__title">This Card Isn&apos;t in the Deck.</h1>
        <p className="not-found__desc">
          The page you requested does not exist or may have moved. Head back to our
          home page or send us an enquiry directly.
        </p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
