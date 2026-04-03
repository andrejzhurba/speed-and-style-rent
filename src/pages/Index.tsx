import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import BookingStrip from "@/components/BookingStrip";
import CategoriesSection from "@/components/CategoriesSection";
import FeaturedCars from "@/components/FeaturedCars";
import HowItWorks from "@/components/HowItWorks";
import BrandMarquee from "@/components/BrandMarquee";
import WhyChooseUs from "@/components/WhyChooseUs";
import FAQSection from "@/components/FAQSection";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <BookingStrip />
      <CategoriesSection />
      <FeaturedCars />
      <HowItWorks />
      <BrandMarquee />
      <WhyChooseUs />
      <FAQSection />
      <ReviewsSection />
      <Footer />
    </div>
  );
};

export default Index;
