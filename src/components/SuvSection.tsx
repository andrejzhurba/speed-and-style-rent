import { useFleet } from "@/hooks/use-fleet";
import CarCard from "./CarCard";
import { useTranslation } from "react-i18next";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Import brand icons for the ribbon
import icon1 from "@/assets/Значки автомобилей/imgi_10_0d229f24-af55-4854-a9aa-8558be6bf034-14-1.webp";
import icon2 from "@/assets/Значки автомобилей/imgi_13_HD-wallpaper-bmw-logo-removebg-preview-2.webp";
import icon3 from "@/assets/Значки автомобилей/imgi_14_0d229f24-af55-4854-a9aa-8558be6bf034-3.webp";
import icon4 from "@/assets/Значки автомобилей/imgi_15_0d229f24-af55-4854-a9aa-8558be6bf034-16.webp";
import icon5 from "@/assets/Значки автомобилей/imgi_16_0d229f24-af55-4854-a9aa-8558be6bf034-18.webp";
import icon6 from "@/assets/Значки автомобилей/imgi_17_0d229f24-af55-4854-a9aa-8558be6bf034-12-1.webp";
import icon7 from "@/assets/Значки автомобилей/imgi_2_0d229f24-af55-4854-a9aa-8558be6bf034-4-1.webp";
import icon8 from "@/assets/Значки автомобилей/imgi_3_0d229f24-af55-4854-a9aa-8558be6bf034-13-1.webp";
import icon9 from "@/assets/Значки автомобилей/imgi_6_0d229f24-af55-4854-a9aa-8558be6bf034-20-e1773313235695.webp";
import icon10 from "@/assets/Значки автомобилей/imgi_8_0d229f24-af55-4854-a9aa-8558be6bf034-11-1.webp";
import icon11 from "@/assets/Значки автомобилей/imgi_9_0d229f24-af55-4854-a9aa-8558be6bf034-19.webp";

const brandIcons = [icon1, icon2, icon3, icon4, icon5, icon6, icon7, icon8, icon9, icon10, icon11];

const SuvSection = () => {
  const { t } = useTranslation();
  const { cars } = useFleet();
  const suvCars = cars.filter((car) => car.isSuvSection);
  
  const displayCars = suvCars.length > 0 
    ? suvCars 
    : cars.filter(car => car.category === "suv");

  if (displayCars.length === 0) return null;

  return (
    <section className="bg-white text-[#333]">
      <div className="px-4 py-20 md:px-6 xl:px-10">
        <div className="w-full">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#d3ad57] md:text-[42px] lg:text-[48px]">
              {t("suv_promo.title")}
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-[15px] leading-relaxed text-[#655f58] md:text-[16px]">
              {t("suv_promo.subtitle")}
            </p>
          </div>

          <div className="mt-16 px-2 md:px-4 lg:px-6">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {displayCars.map((car) => (
                  <CarouselItem key={car.id} className="pl-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                    <CarCard car={car} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="hidden xl:block">
                <CarouselPrevious className="-left-4 h-12 w-12 border-[#e8dfd1] bg-white/80 text-[#caa24e] backdrop-blur-sm hover:bg-white hover:text-[#caa24e]" />
                <CarouselNext className="-right-4 h-12 w-12 border-[#e8dfd1] bg-white/80 text-[#caa24e] backdrop-blur-sm hover:bg-white hover:text-[#caa24e]" />
              </div>
            </Carousel>
          </div>
        </div>
      </div>

      {/* Brand Icon Bar at the bottom */}
      <div className="relative border-y border-white/10 bg-black py-8 overflow-hidden">
        <div className="brand-marquee flex items-center gap-12 whitespace-nowrap px-8 md:gap-20">
          {[...brandIcons, ...brandIcons, ...brandIcons, ...brandIcons].map((icon, i) => (
            <img
              key={i}
              src={icon}
              alt="Brand Icon"
              className="h-[150px] w-[200px] object-contain transition-all duration-300"
            />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black to-transparent" />
      </div>
    </section>
  );
};

export default SuvSection;
