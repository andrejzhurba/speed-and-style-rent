import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Award, Clock3, Shield, Users } from "lucide-react";

const stats = [
  { icon: Award, value: "500+", label: "Cars delivered" },
  { icon: Users, value: "300+", label: "Happy clients" },
  { icon: Shield, value: "100%", label: "Premium fleet" },
  { icon: Clock3, value: "24/7", label: "Support" },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Header />
      <section className="px-4 pb-20 pt-32 md:px-6 xl:px-10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-10 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[36px] border border-white/10 bg-[#0b0b0b] p-8 md:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a14a]">About us</p>
              <h1 className="mt-4 text-4xl font-extrabold uppercase tracking-[-0.04em] md:text-6xl">
                Premium luxury car
                <span className="block text-white/35">rental in Dubai</span>
              </h1>
              <p className="mt-6 text-sm leading-7 text-white/62 md:text-base">
                Speed &amp; Style is built for clients who want more than just a car. We focus on fast response,
                premium presentation, straightforward booking, and a fleet chosen for status, comfort, and driving experience.
              </p>
              <p className="mt-4 text-sm leading-7 text-white/62 md:text-base">
                Whether you need an executive sedan, a supercar for an event, or an SUV for family travel, our team helps you
                rent with confidence and get the vehicle delivered where you need it in Dubai.
              </p>
            </div>

            <div className="rounded-[36px] border border-white/10 bg-[linear-gradient(180deg,#141414_0%,#0b0b0b_100%)] p-8 md:p-10">
              <h2 className="text-2xl font-bold uppercase tracking-[0.02em]">Why clients choose us</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-[24px] border border-white/10 bg-black/20 p-6 text-center">
                    <stat.icon className="mx-auto h-6 w-6 text-[#c9a14a]" />
                    <p className="mt-4 text-3xl font-black">{stat.value}</p>
                    <p className="mt-2 text-sm uppercase tracking-[0.18em] text-white/55">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-[36px] border border-white/10 bg-[#0b0b0b] p-8 md:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a14a]">Our mission</p>
            <h2 className="mt-4 text-3xl font-extrabold uppercase tracking-[-0.04em] md:text-5xl">
              Make luxury rental feel
              <span className="block text-white/35">easy, fast and reliable</span>
            </h2>
            <p className="mt-6 max-w-4xl text-sm leading-7 text-white/62 md:text-base">
              We aim to deliver a premium rental experience without friction: clear communication, trusted support,
              flexible booking, and cars that look as strong on arrival as they do in the photos.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AboutPage;
