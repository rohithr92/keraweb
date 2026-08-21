import { AboutSection } from "@/components/home/AboutSection";
import { CategorySection } from "@/components/home/CategorySection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { HomeHero } from "@/components/home/HomeHero";
import { PromoBanner } from "@/components/home/PromoBanner";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TraditionSection } from "@/components/home/TraditionSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CategorySection />
      <AboutSection />
      <FeaturedProducts />
      <PromoBanner />
      <WhyChooseSection />
      <TraditionSection />
      <TestimonialsSection />
      <FinalCtaSection />
    </>
  );
}
