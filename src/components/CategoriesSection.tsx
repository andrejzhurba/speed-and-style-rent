import { useTranslation } from "react-i18next";
import sportsImg from "@/assets/cat-sports.jpg";
import convertibleImg from "@/assets/cat-convertible.jpg";
import luxuryImg from "@/assets/cat-luxury.jpg";
import suvImg from "@/assets/cat-suv.jpg";
// Falling back to luxury image for electric as cat-electric.jpg was not found in listing
import electricImg from "@/assets/cat-luxury.jpg";

const categories = [
  { 
    id: "sports", 
    image: sportsImg, 
    labelKey: "categories.sports",
    subLabelKey: "Sports car rental in Dubai"
  },
  { 
    id: "convertible", 
    image: convertibleImg, 
    labelKey: "categories.convertible",
    subLabelKey: "Convertible car rental in Dubai"
  },
  { 
    id: "luxury", 
    image: luxuryImg, 
    labelKey: "categories.luxury",
    subLabelKey: "Luxury car rental in Dubai"
  },
  { 
    id: "suv", 
    image: suvImg, 
    labelKey: "categories.suv",
    subLabelKey: "rent Luxury car in dubai"
  },
  { 
    id: "electric", 
    image: electricImg, 
    labelKey: "categories.electric",
    subLabelKey: "Electric car rental in Dubai"
  },
];

const CategoriesSection = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-white px-4 py-20 md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-black uppercase tracking-tighter md:text-5xl">
            {t("categories.title")}
          </h2>
          <p className="mt-4 text-[#7a7a7a]">
            {t("categories.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat) => (
            <div key={cat.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-[#f5f5f5]">
                <img
                  src={cat.image}
                  alt={t(cat.labelKey)}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 transition duration-500 group-hover:opacity-80" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#d3ad57]">
                    {cat.subLabelKey}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-white uppercase">{t(cat.labelKey)}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
