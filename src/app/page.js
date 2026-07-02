import FaqSection from "@/components/home-sections/FaqSection";
import FounderSection from "@/components/home-sections/FounderSection";
import HomeQuoteSection from "@/components/home-sections/HomeQuoteSection";
import ServicesSection from "@/components/home-sections/ServicesSection";
import SliderSection from "@/components/home-sections/SliderSection";
import StateSection from "@/components/home-sections/StateSection";
import StepsSection from "@/components/home-sections/StepsSection";
import TestimonialsSection from "@/components/home-sections/TestimonialsSection";
import TreatmentFocusSection from "@/components/home-sections/TreatmentFocusSection";
import WhyChooseUsSection from "@/components/home-sections/WhyChooseUsSection";

export default function Home() {
  return (
    <>
      <SliderSection />
      <FounderSection />
      <TreatmentFocusSection />
      <HomeQuoteSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <StepsSection />
      <StateSection />
      <FaqSection />
      
    </>
  );
}
