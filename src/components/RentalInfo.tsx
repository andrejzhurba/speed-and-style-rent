import { useTranslation } from "react-i18next";
import linesIcon from "@/assets/Черточки.png";

const RentalInfo = () => {
  const { t } = useTranslation();

  const infoItems = [
    {
      title: t("rental_info.tourists"),
      description: t("rental_info.tourists_desc"),
    },
    {
      title: t("rental_info.residents"),
      description: t("rental_info.residents_desc"),
    },
    {
      title: t("rental_info.delivery"),
      description: t("rental_info.delivery_desc"),
    },
    {
      title: t("rental_info.deposit"),
      description: t("rental_info.deposit_desc"),
    },
    {
      title: t("rental_info.mileage"),
      description: t("rental_info.mileage_desc"),
    },
    {
      title: t("rental_info.insurance"),
      description: t("rental_info.insurance_desc"),
    },
  ];

  return (
    <section className="bg-white px-4 py-24 text-[#333] md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d3ad57]">First Supercar Rental</p>
          <h2 className="text-4xl font-bold tracking-[-0.03em] text-[#d3ad57] md:text-[42px] lg:text-[48px]">
            {t("rental_info.title")}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-[15px] leading-relaxed text-[#655f58] md:text-[16px]">
            {t("rental_info.subtitle")}
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {infoItems.map((item, index) => (
            <div key={index} className="group rounded-[32px] border border-[#e8dfd1] bg-white p-8 transition-all hover:border-[#d3ad57] hover:shadow-xl">
              <div className="mb-6">
                <img src={linesIcon} alt="Lines" className="h-6 w-auto" />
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
