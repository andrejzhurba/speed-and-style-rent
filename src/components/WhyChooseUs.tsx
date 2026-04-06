import { useTranslation } from "react-i18next";
import noDepositIcon from "@/assets/Why Choose First Luxury Car Rental/No Deposit Required.svg";
import supportIcon from "@/assets/Why Choose First Luxury Car Rental/247 VIP Car Support.svg";
import deliveryIcon from "@/assets/Why Choose First Luxury Car Rental/Free Delivery.svg";
import touristIcon from "@/assets/Why Choose First Luxury Car Rental/Tourist Friendly Booking.svg";

const features = [
  {
    icon: noDepositIcon,
    title: "No deposit options",
    description: "Selected cars are available without deposit, depending on approval and booking terms.",
  },
  {
    icon: supportIcon,
    title: "24/7 premium support",
    description: "We stay available around the clock for booking help, handover updates, and quick assistance.",
  },
  {
    icon: deliveryIcon,
    title: "Free delivery in Kyiv",
    description: "Airport, hotel, residence, Obolon, Pechersk, Podil — delivery is handled by our team.",
  },
  {
    icon: touristIcon,
    title: "Tourist friendly booking",
    description: "Tourists can rent with passport, visit visa, driving license, and IDP where required.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#fdfaf3] px-4 py-24 text-[#333] md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d3ad57]">Why choose us</p>
          <h2 className="text-4xl font-bold uppercase tracking-[-0.03em] text-[#333] md:text-5xl lg:text-6xl">
            Why Choose First Luxury 
            <span className="block text-[#d3ad57]">Car Rental Kyiv</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-[#655f58] md:text-[16px]">
            Experience premium service with top brands and no hassle. We deliver excellence to your doorstep across Kyiv.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="group rounded-[32px] border border-[#e8dfd1] bg-white p-8 transition-all hover:border-[#d3ad57] hover:shadow-xl">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fdfaf3] p-3 transition-colors group-hover:bg-[#d3ad57]">
                <img 
                  src={feature.icon} 
                  alt={feature.title} 
                  className="h-10 w-10 transition-all group-hover:brightness-0 group-hover:invert" 
                />
              </div>
              <h3 className="mt-8 text-xl font-bold uppercase tracking-tight text-[#333]">{feature.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#655f58]">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
