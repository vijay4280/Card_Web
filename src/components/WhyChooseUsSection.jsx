import { Award, Layers, PackageCheck, Printer } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/siteData';
import './WhyChooseUsSection.css';

const STRENGTH_ICONS = {
  'print-quality': Printer,
  'custom-packaging': PackageCheck,
  'quality-materials': Award,
  'bulk-capability': Layers,
};

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="section why-section">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow why-eyebrow">Why Choose Us</p>
          <h2 className="section-title why-title">
            Dependable Print Craft from Artwork Proof to Finished Box.
          </h2>
          <p className="section-subtitle why-subtitle">
            Every custom deck combines consistent print quality, tactile card finishes,
            and packaging tailored for smooth distribution.
          </p>
        </div>

        <div className="why-grid">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = STRENGTH_ICONS[item.id] || Printer;
            const stepNumber = String(index + 1).padStart(2, '0');

            return (
              <article key={item.id} className="why-card">
                <div className="why-card__header">
                  <span className="why-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className="why-card__num" aria-hidden="true">
                    {stepNumber}
                  </span>
                </div>
                <h3 className="why-card__title">{item.title}</h3>
                <p className="why-card__desc">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
