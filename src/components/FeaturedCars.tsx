import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import CarCard from "./CarCard";
import { type Car } from "@/data/cars";

interface FeaturedCarsProps {
  cars: Car[];
  title: string;
  subtitle: string;
}

const FeaturedCars = ({ cars, title, subtitle }: FeaturedCarsProps) => {
  if (cars.length === 0) return null;

  return (
    <section className="bg-white px-4 py-20 md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-black uppercase tracking-tighter md:text-5xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#7a7a7a] md:text-base">
            {subtitle}
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {cars.map((car) => (
              <CarouselItem key={car.id} className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <CarCard car={car} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-10 flex justify-center gap-4">
            <CarouselPrevious className="static h-12 w-12 border-2 border-[#eee] bg-white text-black hover:bg-[#d0ad65] hover:text-white" />
            <CarouselNext className="static h-12 w-12 border-2 border-[#eee] bg-white text-black hover:bg-[#d0ad65] hover:text-white" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default FeaturedCars;
