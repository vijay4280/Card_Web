import { PageHeader } from '../components/PageHeader';
import { ContactSection } from '../components/ContactSection';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  usePageMeta(
    'Contact & Enquiry | A India Print House',
    'Send a custom playing card enquiry to A India Print House in New Delhi, India. Reach out for corporate, promotional, souvenir, educational, or poker card projects.'
  );

  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Request a Custom Card Enquiry."
        description="Reach our New Delhi manufacturing workshop directly or send your project requirements using the enquiry form below."
        currentLabel="Contact"
      />
      <ContactSection />
    </>
  );
}
