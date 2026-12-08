import GoldLine from "../components/common/GoldLine";
import HeroSection from "../components/home/HeroSection";
import ServicesSection from "../components/home/ServicesSection";
import HowItWorksSection from "../components/home/HowItWorksSection";
import ProductsSection from "../components/home/ProductsSection";
import CountriesSection from "../components/home/CountriesSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import CTASection from "../components/home/CTASection";
import FAQSection from "../components/home/FAQSection";

export default function HomePage({ setPage }) {
  return (
    <div className="bg-[#000000]">
      <HeroSection setPage={setPage} />
      <GoldLine />
      <ServicesSection />
      <GoldLine />
      <HowItWorksSection />
      <GoldLine />
      <ProductsSection setPage={setPage} />
      <GoldLine />
      <CountriesSection setPage={setPage} />
      <GoldLine />
      <TestimonialsSection />
      <GoldLine />
      <CTASection setPage={setPage} />
      <GoldLine />
      <FAQSection />
    </div>
  );
}
