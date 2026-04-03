import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Shield, Award, Users, Clock } from "lucide-react";

const stats = [
  { icon: Award, value: "500+", label: "Cars Delivered" },
  { icon: Users, value: "300+", label: "Happy Clients" },
  { icon: Shield, value: "100%", label: "Insured Fleet" },
  { icon: Clock, value: "24/7", label: "Support" },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="section-padding pt-32">
        <div className="container mx-auto max-w-4xl">
          <h1 className="font-display text-4xl font-bold md:text-5xl">
            About <span className="gold-text">Elite Drive</span>
          </h1>
          <p className="mt-6 font-body text-lg leading-relaxed text-muted-foreground">
            Elite Drive is Dubai's premier luxury car rental service. We provide an unmatched fleet of supercars, luxury sedans, and premium SUVs for discerning clients who expect nothing but the best.
          </p>
          <p className="mt-4 font-body leading-relaxed text-muted-foreground">
            Founded with a passion for luxury and automotive excellence, we've built our reputation on reliability, transparency, and world-class customer service. Whether you're visiting Dubai for business, celebrating a milestone, or simply want to experience the thrill of driving an exotic car, we deliver an unforgettable experience from start to finish.
          </p>
          <p className="mt-4 font-body leading-relaxed text-muted-foreground">
            Our team is available 24/7 to assist you with bookings, provide free delivery across Dubai, and ensure every detail of your rental experience exceeds expectations.
          </p>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-lg border border-border bg-card p-6 text-center">
                <s.icon className="mx-auto h-8 w-8 text-primary" />
                <p className="mt-3 font-display text-2xl font-bold">{s.value}</p>
                <p className="mt-1 font-body text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-lg border border-border bg-card p-8 md:p-12">
            <h2 className="font-display text-2xl font-bold">
              Our <span className="gold-text">Mission</span>
            </h2>
            <p className="mt-4 font-body leading-relaxed text-muted-foreground">
              To provide the finest luxury car rental experience in Dubai with transparency, premium service, and an unmatched fleet. We believe every journey should be extraordinary, and we work tirelessly to make that a reality for every client.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AboutPage;
