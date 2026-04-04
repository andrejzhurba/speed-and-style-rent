import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import FeaturedCars from "@/components/FeaturedCars";
import BrandMarquee from "@/components/BrandMarquee";
import WhyChooseUs from "@/components/WhyChooseUs";
import FAQSection from "@/components/FAQSection";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";
import HowItWorks from "@/components/HowItWorks";
import { useFleet } from "@/hooks/use-fleet";
import { useTranslation } from "react-i18next";

const Index = () => {
  const { cars } = useFleet();
  const { t } = useTranslation();

  const featuredCars = cars.filter((car) => car.isFeatured);
  const luxurySectionCars = cars.filter((car) => car.isLuxurySection);
  const suvSectionCars = cars.filter((car) => car.isSuvSection);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <CategoriesSection />
        
        {/* Luxury Section */}
        <FeaturedCars 
          cars={luxurySectionCars} 
          title={t("luxury_section.title")} 
          subtitle={t("luxury_section.subtitle")} 
        />

        <HowItWorks />
        <BrandMarquee />

        {/* SUV Section */}
        <FeaturedCars 
          cars={suvSectionCars} 
          title={t("suv_section.title")} 
          subtitle={t("suv_section.subtitle")} 
        />

        {/* Featured Lamborghini Section */}
        <FeaturedCars 
          cars={featuredCars} 
          title={t("featured.title")} 
          subtitle={t("featured.subtitle")} 
        />

        <WhyChooseUs />
        <FAQSection />
        <ReviewsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
