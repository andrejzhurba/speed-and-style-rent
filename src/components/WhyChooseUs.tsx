import { Clock3, Globe, Shield, Truck } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "No deposit options",
    description: "Selected cars are available without deposit, depending on approval and booking terms.",
  },
  {
    icon: Clock3,
    title: "24/7 premium support",
    description: "We stay available around the clock for booking help, handover updates, and quick assistance.",
  },
  {
    icon: Truck,
    title: "Free delivery in Dubai",
    description: "Airport, hotel, residence, Marina, Downtown, Palm Jumeirah — delivery is handled by our team.",
  },
  {
    icon: Globe,
    title: "Tourist friendly booking",
    description: "Tourists can rent with passport, visit visa, driving license, and IDP where required.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#0a0a0a] px-4 py-20 md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a14a]">Why choose us</p>
          <h2 className="text-4xl font-extrabold uppercase tracking-[-0.04em] text-white md:text-6xl">
            Premium service with
            <span className="block text-white/35">top brands and no hassle</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-[28px] border border-white/10 bg-[#050505] p-8 transition hover:border-[#c9a14a]/35">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c9a14a]/12 text-[#c9a14a]">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-bold uppercase tracking-[0.02em] text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/60">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
