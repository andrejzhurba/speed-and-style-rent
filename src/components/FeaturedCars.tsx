import { useData } from "@/hooks/use-data";
import CarCard from "./CarCard";
import { useTranslation } from "react-i18next";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const FeaturedCars = () => {
  const { t } = useTranslation();
  const { cars } = useData();
  const featuredCars = cars.filter((car) => car.is_featured);
  
  if (featuredCars.length === 0) return null;

  return (
    <section className="bg-[#050505] px-4 py-20 text-white md:px-6 xl:px-10">
      <div className="w-full container mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#d3ad57] md:text-[42px] lg:text-[48px]">
            {t("featured.title")}
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-[15px] leading-relaxed text-white/60 md:text-[16px]">
            {t("featured.subtitle")}
          </p>
        </div>

        <div className="mt-16">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent>
              {featuredCars.map((car) => (
                <CarouselItem key={car.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <CarCard car={car} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden xl:flex" />
            <CarouselNext className="hidden xl:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;
