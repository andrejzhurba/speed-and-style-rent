import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cars } from "@/data/cars";
import CarCard from "./CarCard";

const FeaturedCars = () => {
  const featured = cars.slice(0, 4);

  return (
    <section className="bg-[#050505] px-4 py-24 md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a14a]">Luxury cars in Dubai</p>
            <h2 className="text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.05em] text-white md:text-6xl xl:text-7xl">
              Explore our premium
              <span className="block text-white/35">fleet collection</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/60 md:text-base">
              Discover supercars, luxury sedans, executive SUVs, and standout convertibles available for daily booking in Dubai.
            </p>
          </div>

          <Link
            to="/fleet"
            className="inline-flex items-center gap-3 self-start rounded-full border border-white/15 px-7 py-4 text-[11px] font-bold uppercase tracking-[0.24em] text-white transition hover:border-[#c9a14a] hover:text-[#c9a14a]"
          >
            View all cars
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;
