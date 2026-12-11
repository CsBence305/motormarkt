import { BrowseSection } from "@/components/home/browse-section";
import { FeaturedListings } from "@/components/home/featured-listings";
import { HeroSection } from "@/components/home/hero-section";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { WhySection } from "@/components/home/why-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedListings />
      <BrowseSection />
      <WhySection />
      <NewsletterSection />
    </>
  );
}
