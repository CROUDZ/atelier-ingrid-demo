import HeroSection from '@/components/home/HeroSection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import ProcessSection from '@/components/home/ProcessSection';
import CustomOrderSection from '@/components/home/CustomOrderSection';
import ReviewsSection from '@/components/home/ReviewsSection';
import AboutSection from '@/components/home/AboutSection';
import { ThreadedPage } from '@/components/atelier/Thread';
import { getApprovedReviews, getFeaturedProducts } from '@/content/catalogue';
import { siteName } from '@/lib/config';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `${siteName} - boutique de démonstration`,
  description:
    'Créations couture faites à la main : pièces mises en avant, savoir-faire ' +
    'et commandes sur mesure. Boutique de démonstration, sans données réelles.',
};

export default function HomePage() {
  const products = getFeaturedProducts(3);
  const reviews = getApprovedReviews(3);

  return (
    <ThreadedPage>
      <HeroSection />
      <FeaturedProducts products={products} />
      <ProcessSection />
      <CustomOrderSection />
      <ReviewsSection reviews={reviews} />
      <AboutSection />
    </ThreadedPage>
  );
}
