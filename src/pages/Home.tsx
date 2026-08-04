import { Hero } from '@/components/home/Hero';
import { StatsBar } from '@/components/home/StatsBar';
import { SignatureCoffee } from '@/components/home/SignatureCoffee';
import { PopularFood } from '@/components/home/PopularFood';
import { MoodRecommender } from '@/components/home/MoodRecommender';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { Testimonials } from '@/components/home/Testimonials';
import { GalleryPreview } from '@/components/home/GalleryPreview';
import { ReservationCTA } from '@/components/home/ReservationCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <SignatureCoffee />
      <PopularFood />
      <MoodRecommender />
      <WhyChooseUs />
      <Testimonials />
      <GalleryPreview />
      <ReservationCTA />
    </>
  );
}
