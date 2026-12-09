import { PageHeader } from '../components/PageHeader';
import { CategoriesSection } from '../components/CategoriesSection';
import { CtaBanner } from '../components/CtaBanner';
import { usePageMeta } from '../hooks/usePageMeta';

export function CategoriesPage() {
  usePageMeta(
    'Product Categories | A India Print House',
    'Browse A India Print House custom card categories: Premium Playing Cards, Promotional Decks, Corporate & Branded, Educational Flashcards, Souvenir Decks, and Poker Cards.'
  );

  return (
    <>
      <PageHeader
        eyebrow="Product Categories"
        title="Custom Playing Cards & Specialty Decks."
        description="Explore six core deck categories tailored for corporate gifting, marketing campaigns, classrooms, retail souvenirs, and tabletop card games."
        currentLabel="Categories"
      />
      <CategoriesSection showIdealFor />
      <CtaBanner
        title="Need Help Choosing the Right Format?"
        description="Tell us about your audience or project goals and we will recommend a suitable card category and packaging style."
        secondaryLabel="Explore Featured Work"
        secondaryTo="/work"
      />
    </>
  );
}
