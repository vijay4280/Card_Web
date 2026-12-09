import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './PageHeader.css';

export function PageHeader({
  eyebrow,
  title,
  description,
  currentLabel,
  parentLink = null,
}) {
  return (
    <section className="page-header">
      <div className="page-header__backdrop" aria-hidden="true" />
      <div className="container page-header__inner">
        <nav className="page-breadcrumb" aria-label="Breadcrumb">
          <Link to="/" className="page-breadcrumb__link">
            Home
          </Link>
          {parentLink && (
            <>
              <ChevronRight size={14} aria-hidden="true" />
              <Link to={parentLink.to} className="page-breadcrumb__link">
                {parentLink.label}
              </Link>
            </>
          )}
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page" className="page-breadcrumb__current">
            {currentLabel}
          </span>
        </nav>

        <p className="page-header__eyebrow">{eyebrow}</p>
        <h1 className="page-header__title">{title}</h1>
        <p className="page-header__desc">{description}</p>
      </div>
    </section>
  );
}
