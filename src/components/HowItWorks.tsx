import { Car, FileText, CalendarCheck } from "lucide-react";

const steps = [
  {
    icon: Car,
    title: "Choose Your Car",
    description: "Browse our premium fleet of supercars, SUVs, and luxury sedans. Find the perfect car for your Dubai adventure.",
  },
  {
    icon: FileText,
    title: "Submit Documents",
    description: "Provide a valid driving license and passport or Emirates ID. Tourists with an international permit are welcome.",
  },
  {
    icon: CalendarCheck,
    title: "Confirm & Delivery",
    description: "Select your dates and confirm. Free delivery to your hotel, residence, or any location across Dubai.",
  },
];

const HowItWorks = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            How It <span className="gold-text">Works</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-body text-muted-foreground">
            Booking your luxury car in Dubai is simple, fast, and handled directly by our team.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="group text-center">
              <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-primary/30 transition-colors group-hover:border-primary">
                <step.icon className="h-8 w-8 text-primary" />
                <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full gold-gradient font-body text-xs font-bold text-primary-foreground">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
