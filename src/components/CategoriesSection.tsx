import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const CategoriesSection = () => {
  const { t } = useTranslation();

  const categoryData = [
    {
      id: "sports",
      name: t("categories.sports"),
      image:
        "https://firstsupercarrental.com/wp-content/uploads/elementor/thumbs/rent-Luxury-car-in-dubai-rkqjbofylaagmkd7z21d9h50bbgxqc8y7i5v4n20ts.webp",
    },
    {
      id: "convertible",
      name: t("categories.convertible"),
      image:
        "https://firstsupercarrental.com/wp-content/uploads/elementor/thumbs/2024_24-3-rkqj967gd6uxo00alz16m3wrabtp7eapv3j922rtf4.webp",
    },
    {
      id: "luxury",
      name: t("categories.luxury"),
      image:
        "https://firstsupercarrental.com/wp-content/uploads/elementor/thumbs/2024_24-2-rkqj7f89nagq24jrtpt6h1svhig3vocpaftpwjd700.webp",
    },
    {
      id: "suv",
      name: t("categories.suv"),
      image:
        "https://firstsupercarrental.com/wp-content/uploads/elementor/thumbs/2024_24-1-1-1-rl6e35kee48i4rj6dljbdpe5wqxjq4gmp9rc9ipdqm.webp",
    },
    {
      id: "electric",
      name: t("categories.electric"),
      image:
        "https://firstsupercarrental.com/wp-content/uploads/elementor/thumbs/cybertruck-r0yd49j6dij2ftni4utb23ukoft119tyvcnz4zwib4.webp",
    },
  ];

  return (
    <section className="bg-[#efefef] px-4 py-24 text-[#1f1f1f] md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-[-0.03em] md:text-5xl">{t("categories.title")}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-black/60 md:text-base">
            {t("categories.subtitle")}
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {categoryData.map((cat) => (
            <Link key={cat.id} to={`/fleet?category=${cat.id === "electric" ? "luxury" : cat.id}`} className="group text-center">
              <div className="flex h-[130px] items-end justify-center overflow-hidden rounded-[24px] bg-transparent px-3">
                <img
                  src={cat.image}
                  alt={`${cat.name} cars for rent`}
                  loading="lazy"
                  className="h-auto max-h-[105px] w-auto max-w-full object-contain drop-shadow-[0_18px_20px_rgba(0,0,0,0.16)] transition duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-5 text-[32px] font-normal tracking-[-0.04em] text-[#2c2c2c] md:text-[36px]">
                {cat.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
