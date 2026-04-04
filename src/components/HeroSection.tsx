import { Calendar } from "lucide-react";

const heroVideo = "/hero-video.mp4";
const heroFallback = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2000&auto=format&fit=crop";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#050505] pt-24 text-white md:pt-28 xl:pt-32">
      <div className="absolute inset-0">
        <video className="h-full w-full object-cover" autoPlay muted loop playsInline poster={heroFallback}>
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#8f8a83]/58" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(137,131,123,0.58)_0%,rgba(121,116,109,0.32)_38%,rgba(25,22,20,0.50)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#050505] to-transparent" />
      </div>

      <div className="relative w-full max-w-[1400px] px-4 pb-20 md:px-6 xl:ml-0 xl:mr-auto xl:px-10 xl:pb-24">
        <div className="min-h-[72vh] pt-20 xl:pt-24">
          <div className="max-w-4xl">
            <h1 className="text-4xl font-bold tracking-[-0.04em] text-white md:text-6xl xl:text-[64px]">
              Luxury Car Rental in Kyiv
            </h1>
            <p className="mt-4 max-w-3xl text-base text-white/90 md:text-lg">
              Kyiv’s Most Trusted Luxury Car Rental. Premium Service, 24/7 Support, and Free Delivery Across Kyiv.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/92">
              {[
                "Free Delivery in Kyiv",
                "Tourist Friendly",
                "Selected Cars Without Deposit",
                "24/7 Support",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#d3ad57]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button className="rounded-full bg-[#d3ad57] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#e3bf70]">
                Rent A Car
              </button>
              <button className="rounded-full border border-white/35 bg-transparent px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10">
                Contact Us
              </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 -mt-8 rounded-[30px] border border-white/10 bg-[#2b2a29] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.45)] md:p-8 xl:px-10 xl:py-8">
          <div className="grid gap-5 xl:grid-cols-[240px_repeat(5,minmax(0,1fr))_140px] xl:items-end xl:gap-4">
            <div>
              <p className="text-[17px] font-bold leading-[1.35] text-white md:text-[20px]">
                Need To Rent a Luxury Supercar?
              </p>
            </div>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">Full Name <span className="text-[#d3ad57]">*</span></span>
              <input type="text" placeholder="Your Name" className="h-12 w-full rounded-full border border-white/18 bg-[#322f2e] px-5 text-sm text-white placeholder:text-white/45 outline-none" />
            </label>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">Email <span className="text-[#d3ad57]">*</span></span>
              <input type="email" placeholder="Your Email" className="h-12 w-full rounded-full border border-white/18 bg-[#322f2e] px-5 text-sm text-white placeholder:text-white/45 outline-none" />
            </label>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">Phone Number</span>
              <input type="tel" placeholder="Phone Number" className="h-12 w-full rounded-full border border-white/18 bg-[#322f2e] px-5 text-sm text-white placeholder:text-white/45 outline-none" />
            </label>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">Date From</span>
              <div className="flex h-12 items-center rounded-full border border-white/18 bg-[#322f2e] px-5 text-sm text-white/65">
                <Calendar className="mr-2 h-4 w-4" />
                MM/DD/YY
              </div>
            </label>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">Date To</span>
              <div className="flex h-12 items-center rounded-full border border-white/18 bg-[#322f2e] px-5 text-sm text-white/65">
                <Calendar className="mr-2 h-4 w-4" />
                MM/DD/YY
              </div>
            </label>

            <button className="h-12 rounded-full bg-[#d3ad57] px-7 text-sm font-bold text-white transition hover:bg-[#e3bf70] xl:mb-0.5">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
