import { useTranslation } from "react-i18next";
import { Clock, Calendar, Zap, CreditCard } from "lucide-react";

const options = [
  "Ferrari Rental in Kyiv",
  "Audi Rental in Kyiv",
  "Aston Martin Rental in Kyiv",
  "Bentley Rental in Kyiv",
  "BMW Rental in Kyiv",
  "Cadillac Rental in Kyiv",
  "Lamborghini Rental in Kyiv",
  "McLaren Rental in Kyiv",
  "Mercedes-Benz Rental in Kyiv",
  "Range Rover Rental in Kyiv",
  "Rolls-Royce Rental in Kyiv",
  "Maserati Rental in Kyiv",
];

const RentalOptions = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-white px-4 py-24 text-[#333] md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d3ad57]">Rental Flexibility</p>
          <h2 className="text-4xl font-bold tracking-[-0.03em] text-[#333] md:text-[42px] lg:text-[48px]">
            Rental Options We Have
          </h2>
          <h3 className="mt-4 text-2xl font-bold text-[#d3ad57]">Daily, Weekly & Monthly Luxury Car Rental</h3>
        </div>

        <div className="mt-16 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {options.map((option, index) => (
            <div key={index} className="rounded-2xl border border-[#e8dfd1] bg-[#fdfaf3] p-6 text-center transition-all hover:border-[#d3ad57] hover:shadow-md">
              <p className="font-semibold text-[#333]">{option}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RentalOptions;
