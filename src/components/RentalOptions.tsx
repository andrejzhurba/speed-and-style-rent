import { useTranslation } from "react-i18next";
import { Clock, Calendar, Zap, CreditCard } from "lucide-react";

const brandKeys = [
  "ferrari", "audi", "aston_martin", "bentley", "bmw", "cadillac",
  "lamborghini", "mclaren", "mercedes", "range_rover", "rolls_royce", "maserati"
];

const RentalOptions = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-white px-4 py-24 text-[#333] md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d3ad57]">First Supercar Rental</p>
          <h2 className="text-4xl font-bold tracking-[-0.03em] text-[#333] md:text-[42px] lg:text-[48px]">
            {t("rental_options.title")}
          </h2>
          <h3 className="mt-4 text-2xl font-bold text-[#d3ad57]">{t("rental_options.subtitle")}</h3>
        </div>

        <div className="mt-16 grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {brandKeys.map((key, index) => (
            <div key={index} className="rounded-2xl border border-[#e8dfd1] bg-[#fdfaf3] p-6 text-center transition-all hover:border-[#d3ad57] hover:shadow-md">
              <p className="font-semibold text-[#333]">{t(`footer.links.${key}`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RentalOptions;
