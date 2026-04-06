import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import LuxurySection from "@/components/LuxurySection";
import FeaturedCars from "@/components/FeaturedCars";
import BrandMarquee from "@/components/BrandMarquee";
import CategoriesSection from "@/components/CategoriesSection";
import HowItWorks from "@/components/HowItWorks";
import SuvSection from "@/components/SuvSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import RentalInfo from "@/components/RentalInfo";
import DocumentsNeeded from "@/components/DocumentsNeeded";
import FAQSection from "@/components/FAQSection";
import ReviewsSection from "@/components/ReviewsSection";
import InstagramSection from "@/components/InstagramSection";
import RentalOptions from "@/components/RentalOptions";
import SocialSection from "@/components/SocialSection";
import Footer from "@/components/Footer";
import { Instagram, MessageCircle, Phone } from "lucide-react";

const socialCards = [
  {
    title: "Daily supercar updates",
    text: "Follow new arrivals, offers, and premium delivery moments from our fleet in Dubai.",
    icon: Instagram,
    action: "Follow on Instagram",
  },
  {
    title: "Fast WhatsApp booking",
    text: "Get availability, pricing, and booking support directly with our team in minutes.",
    icon: MessageCircle,
    action: "Chat on WhatsApp",
  },
  {
    title: "Direct call support",
    text: "Need a car urgently? Call us directly and we will guide you through the fastest option.",
    icon: Phone,
    action: "Call now",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Header />
      <main>
        <HeroSection />
        <CategoriesSection />
        <LuxurySection />
        <HowItWorks />
        <SuvSection />
        <FeaturedCars />
        <WhyChooseUs />
        <RentalInfo />
        <DocumentsNeeded />
        <FAQSection />
        <ReviewsSection />
        <InstagramSection />
        <RentalOptions />
        <SocialSection />
        {/* 
        <BrandMarquee />
        <HowItWorks />
        <WhyChooseUs />

        <section className="bg-[#0a0a0a] px-4 py-20 md:px-6 xl:px-10">
          <div className="container mx-auto rounded-[36px] border border-white/10 bg-[linear-gradient(180deg,#141414_0%,#0b0b0b_100%)] p-8 md:p-10">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a14a]">Stay connected</p>
              <h2 className="text-4xl font-extrabold uppercase tracking-[-0.04em] text-white md:text-6xl">
                More ways to book,
                <span className="block text-white/35">follow and contact us</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {socialCards.map((card) => (
                <div key={card.title} className="rounded-[28px] border border-white/10 bg-black/20 p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c9a14a]/12 text-[#c9a14a]">
                    <card.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold uppercase tracking-[0.02em] text-white">{card.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/60">{card.text}</p>
                  <div className="mt-6 text-[11px] font-bold uppercase tracking-[0.22em] text-[#c9a14a]">{card.action}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ReviewsSection />
        <FAQSection />
        */}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
