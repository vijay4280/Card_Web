import { PageHeader } from '../components/PageHeader';
import { FeaturedWorkSection } from '../components/FeaturedWorkSection';
import { CtaBanner } from '../components/CtaBanner';
import { usePageMeta } from '../hooks/usePageMeta';

export function WorkPage() {
  usePageMeta(
    'Featured Work | A India Print House',
    'View illustrative custom playing card deck projects inspired by corporate, promotional, and collector editions for recognizable brands.'
  );

  return (
    <>
      <PageHeader
        eyebrow="Sample Showcase"
        title="Featured Custom Deck Projects."
        description="Filter across corporate gifting, promotional campaigns, and souvenir collector editions to see how custom decks come together."
        currentLabel="Featured Work"
      />
      <FeaturedWorkSection enableFilter />
      <CtaBanner
        title="Inspired by One of These Deck Styles?"
        description="Select a project style or share your own artwork direction—our New Delhi print house will help bring your custom deck to life."
      />
    </>
  );
}
