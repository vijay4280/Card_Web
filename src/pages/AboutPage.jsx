import { PageHeader } from '../components/PageHeader';
import { AboutSection } from '../components/AboutSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { CtaBanner } from '../components/CtaBanner';
import { PRODUCTION_STEPS } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';
import './AboutPage.css';

export function AboutPage() {
  usePageMeta(
    'About Us | A India Print House',
    'Learn about A India Print House, our multi-generational custom card printing heritage in New Delhi, production process, and specialty packaging capabilities.'
  );

  return (
    <>
      <PageHeader
        eyebrow="Our Heritage & Craft"
        title="Custom Playing Card Manufacturing from New Delhi."
        description="A India Print House combines decades of Indian print expertise with custom structural packaging for brands, educators, and game creators."
        currentLabel="About"
      />

      <AboutSection isStandalonePage />

      <section className="section process-section">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">How We Work</p>
            <h2 className="section-title">From Artwork Layout to Finished Deck.</h2>
            <p className="section-subtitle">
              A clear, collaborative workflow designed to make custom card production
              straightforward for corporate teams, brands, and independent creators.
            </p>
          </div>

          <div className="process-grid">
            {PRODUCTION_STEPS.map((item) => (
              <article key={item.step} className="process-card">
                <span className="process-card__step">{item.step}</span>
                <h3 className="process-card__title">{item.title}</h3>
                <p className="process-card__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUsSection />
      <CtaBanner
        secondaryLabel="View Sample Work"
        secondaryTo="/work"
      />
    </>
  );
}
