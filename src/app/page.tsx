import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { TrustStats } from "@/components/landing/TrustStats";
import { PropertyTypes } from "@/components/landing/PropertyTypes";
import { FeaturedListings } from "@/components/landing/FeaturedListings";
import { WhyChooseUs } from "@/components/landing/WhyChooseUs";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { FeaturedAgents } from "@/components/landing/FeaturedAgents";
import { Testimonials } from "@/components/landing/Testimonials";
import { CTABanner } from "@/components/landing/CTABanner";
import { Footer } from "@/components/landing/Footer";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />
      <Hero />
      <TrustStats />
      <PropertyTypes />
      <FeaturedListings />
      <WhyChooseUs />
      <HowItWorks />
      <FeaturedAgents />
      <Testimonials />
      <CTABanner />
      <Footer />
    </div>
  );
}
