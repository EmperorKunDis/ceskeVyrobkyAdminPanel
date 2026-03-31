import { HeroSection } from "@/components/marketing/hero-section";
import { StatsSection } from "@/components/marketing/stats-section";
import { AboutSection } from "@/components/marketing/about-section";
import { GallerySection } from "@/components/marketing/gallery-section";
import { NewsSection } from "@/components/marketing/news-section";
import { FeaturesSection } from "@/components/marketing/features-section";
import { PricingSection } from "@/components/marketing/pricing-section";

export default function MarketingPage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <GallerySection />
      <NewsSection />
      <FeaturesSection />
      <PricingSection />
    </>
  );
}
