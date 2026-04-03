import { Shield, Clock, Truck, Globe } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "No Deposit Required",
    description: "Selected cars available without deposit, depending on vehicle and booking approval.",
  },
  {
    icon: Clock,
    title: "24/7 VIP Support",
    description: "Our team is available around the clock for booking support, delivery, and assistance.",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Free delivery across Dubai — hotels, residences, Marina, Downtown, Palm Jumeirah.",
  },
  {
    icon: Globe,
    title: "Tourist Friendly",
    description: "Tourists can book with passport, visit visa, home country license, and IDP where required.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Why Choose <span className="gold-text">Elite Drive</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-body text-muted-foreground">
            Premium service, top brands, and no hidden catches.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-lg border border-border bg-card p-8 text-center transition-all duration-300 hover:border-primary/30 hover-gold"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
