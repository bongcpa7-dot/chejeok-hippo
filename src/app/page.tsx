import HeroSection from "@/components/sections/HeroSection";
import TrustBar from "@/components/sections/TrustBar";
import PainPointSection from "@/components/sections/PainPointSection";
import BeforeAfterSection from "@/components/sections/BeforeAfterSection";
import ServiceSplitSection from "@/components/sections/ServiceSplitSection";
import ProcessSection from "@/components/sections/ProcessSection";
import PricingPreview from "@/components/sections/PricingPreview";
import ReviewSection from "@/components/sections/ReviewSection";
import ClosingCTA from "@/components/sections/ClosingCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <PainPointSection />
      <BeforeAfterSection />
      <ServiceSplitSection />
      <ProcessSection />
      <PricingPreview />
      <ReviewSection />
      <ClosingCTA />
    </>
  );
}
