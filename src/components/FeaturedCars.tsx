import { Link } from "react-router-dom";
import { cars } from "@/data/cars";
import CarCard from "./CarCard";

const FeaturedCars = () => {
  const featured = cars.slice(0, 4);

  return (
    <section className="bg-[#f4f1ec] px-4 py-24 text-[#2f2b28] md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#caa24e] md:text-5xl">Luxury Car in Kyiv</h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-[#655f58] md:text-base">
            Drive a high-performance car that feels as good as it looks. Our fleet is all about luxury cars,
            power, and making memories behind the wheel.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/fleet"
            className="rounded-full bg-[#caa24e] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#d8b15c]"
          >
            View All Car Listings
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;
