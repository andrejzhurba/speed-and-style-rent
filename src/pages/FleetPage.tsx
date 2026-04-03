import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import { cars } from "@/data/cars";

const FleetPage = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [activeBrand, setActiveBrand] = useState("all");

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const catMatch = activeCategory === "all" || car.category === activeCategory;
      const brandMatch = activeBrand === "all" || car.brand === activeBrand;
      return catMatch && brandMatch;
    });
  }, [activeCategory, activeBrand]);

  const allBrands = useMemo(() => [...new Set(cars.map((c) => c.brand))], []);
  const categories = ["all", "sports", "convertible", "luxury", "suv"];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="section-padding pt-32">
        <div className="container mx-auto">
          <h1 className="font-display text-4xl font-bold md:text-5xl">
            Our <span className="gold-text">Fleet</span>
          </h1>
          <p className="mt-4 max-w-xl font-body text-muted-foreground">
            Browse our premium collection of luxury, sports, and exotic cars available for rent in Dubai.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-sm px-5 py-2 font-body text-xs font-medium uppercase tracking-wider transition-all ${
                  activeCategory === cat
                    ? "gold-gradient text-primary-foreground"
                    : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {cat === "all" ? "All Cars" : cat}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => setActiveBrand("all")}
              className={`rounded-sm px-4 py-1.5 font-body text-xs transition-all ${
                activeBrand === "all"
                  ? "text-primary underline underline-offset-4"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All Brands
            </button>
            {allBrands.map((brand) => (
              <button
                key={brand}
                onClick={() => setActiveBrand(brand)}
                className={`rounded-sm px-4 py-1.5 font-body text-xs transition-all ${
                  activeBrand === brand
                    ? "text-primary underline underline-offset-4"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          {filteredCars.length === 0 && (
            <p className="mt-16 text-center font-body text-muted-foreground">
              No cars found for the selected filters.
            </p>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default FleetPage;
