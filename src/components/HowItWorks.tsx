import { CalendarCheck, Car, FileText } from "lucide-react";

const steps = [
  {
    icon: Car,
    title: "Choose your car",
    description:
      "Browse our fleet of supercars, SUVs, convertibles, and executive models. Pick the vehicle that matches your trip, event, or business schedule.",
  },
  {
    icon: FileText,
    title: "Send documents",
    description:
      "Share your passport or Emirates ID, driving license, and travel details. Our team reviews everything quickly and confirms availability.",
  },
  {
    icon: CalendarCheck,
    title: "Confirm & drive",
    description:
      "We lock the booking, arrange delivery across Dubai, and hand over the car ready for your trip — fast, smooth, and direct.",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-[#050505] px-4 py-20 md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a14a]">How it works</p>
          <h2 className="text-4xl font-extrabold uppercase tracking-[-0.04em] text-white md:text-6xl">
            Booking your luxury car
            <span className="block text-white/35">is simple and fast</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/60 md:text-base">
            Just a few steps between you and your next drive in Dubai.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="rounded-[28px] border border-white/10 bg-[#0d0d0d] p-8">
              <div className="mb-8 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c9a14a]/12 text-[#c9a14a]">
                  <step.icon className="h-6 w-6" />
                </div>
                <span className="text-5xl font-black text-white/10">0{i + 1}</span>
              </div>
              <h3 className="text-xl font-bold uppercase tracking-[0.02em] text-white">{step.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/60">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
