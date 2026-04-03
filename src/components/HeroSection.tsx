import { Link } from "react-router-dom";
import { ArrowRight, Shield, Clock, Truck, Globe } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      <img
        src={heroBg}
        alt="Luxury supercar driving on Dubai highway"
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 dark-overlay" />

      <div className="relative z-10 container mx-auto px-4 pt-24 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
            Premium Car
            <br />
            <span className="gold-text">Rental in Dubai</span>
          </h1>
          <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-muted-foreground md:text-xl">
            Dubai's most trusted luxury car rental. Premium service, 24/7 support, and free delivery across Dubai.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            {[
              { icon: Truck, text: "Free Delivery" },
              { icon: Globe, text: "Tourist Friendly" },
              { icon: Shield, text: "No Deposit" },
              { icon: Clock, text: "24/7 Support" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-primary" />
                <span className="font-body">{text}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/fleet"
              className="gold-gradient flex items-center gap-2 rounded-sm px-8 py-3.5 font-body text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90"
            >
              Explore Fleet <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="flex items-center gap-2 rounded-sm border border-foreground/20 px-8 py-3.5 font-body text-sm font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
