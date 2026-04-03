import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cars } from "@/data/cars";
import CarCard from "./CarCard";

const FeaturedCars = () => {
  const featured = cars.slice(0, 4);

  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Luxury Cars in <span className="gold-text">Dubai</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-body text-muted-foreground">
            Drive a high-performance car that feels as good as it looks. Our fleet is all about luxury, power, and making memories behind the wheel.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/fleet"
            className="inline-flex items-center gap-2 rounded-sm border border-primary px-8 py-3 font-body text-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            View All Cars <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;
