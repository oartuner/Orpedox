import HeroSection from "@/components/HeroSection";
import CategoryShowcase from "@/components/CategoryShowcase";
import ProductsSection from "@/components/ProductsSection";
import ScienceSection from "@/components/ScienceSection";
import WhyUsSection from "@/components/WhyUsSection";
import B2BSection from "@/components/B2BSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ScienceSection />
      <CategoryShowcase />
      <ProductsSection />
      <WhyUsSection />
      <B2BSection />
    </main>
  );
}


