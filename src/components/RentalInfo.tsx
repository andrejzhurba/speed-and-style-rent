import { useTranslation } from "react-i18next";
import { Info, FileText, MapPin, Wallet, Gauge, ShieldCheck } from "lucide-react";

const infoItems = [
  {
    icon: FileText,
    title: "For Tourists",
    description: "Passport, visit visa, home country driving license, and IDP where required.",
  },
  {
    icon: FileText,
    title: "For Ukraine Residents",
    description: "Passport and a valid Ukraine driving license are required to complete the booking.",
  },
  {
    icon: MapPin,
    title: "Delivery Areas",
    description: "We offer delivery across Kyiv, including hotels, residences, Obolon, Pechersk, Podil, Atmosfera Mall, and airport delivery by request.",
  },
  {
    icon: Wallet,
    title: "Deposit Policy",
    description: "Selected cars may be available without deposit, subject to vehicle type, rental period, and booking approval.",
  },
  {
    icon: Gauge,
    title: "Mileage Policy",
    description: "Daily mileage allowance may vary by vehicle category. Extra mileage charges may apply depending on the selected car and rental terms.",
  },
  {
    icon: ShieldCheck,
    title: "Insurance",
    description: "Standard insurance is included where applicable. Additional coverage options may be available depending on the vehicle and rental package.",
  },
];

const RentalInfo = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-white px-4 py-24 text-[#333] md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d3ad57]">First Supercar Rental</p>
          <h2 className="text-4xl font-bold tracking-[-0.03em] text-[#d3ad57] md:text-[42px] lg:text-[48px]">
            Rental Information
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-[15px] leading-relaxed text-[#655f58] md:text-[16px]">
            Everything you need to know before booking your luxury car rental in Kyiv, from required documents to delivery, deposit, mileage, and insurance details.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {infoItems.map((item, index) => (
            <div key={index} className="group rounded-[32px] border border-[#e8dfd1] bg-white p-8 transition-all hover:border-[#d3ad57] hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fdfaf3] text-[#d3ad57] transition-colors group-hover:bg-[#d3ad57] group-hover:text-white">
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-[#333]">{item.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#655f58]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RentalInfo;
