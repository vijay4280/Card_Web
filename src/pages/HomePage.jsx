import { Hero } from '../components/Hero';
import { AboutSection } from '../components/AboutSection';
import { CategoriesSection } from '../components/CategoriesSection';
import { FeaturedWorkSection } from '../components/FeaturedWorkSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { CtaBanner } from '../components/CtaBanner';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta(
    'A India Print House | Custom Playing Cards & Specialty Card Decks',
    'A India Print House is a New Delhi manufacturer of custom playing cards, corporate promotional decks, poker cards, educational flashcards, and specialty card games.'
  );

  return (
    <>
      <Hero />
      <AboutSection />
      <CategoriesSection showViewAllLink />
      <FeaturedWorkSection enableFilter={false} limit={3} showViewAllLink />
      <WhyChooseUsSection />
      <CtaBanner />
    </>
  );
}
