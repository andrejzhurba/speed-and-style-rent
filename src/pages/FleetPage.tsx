import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import { useFleet } from "@/hooks/use-fleet";

const FleetPage = () => {
  const { cars } = useFleet();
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
  }, [activeCategory, activeBrand, cars]);

  const allBrands = useMemo(() => [...new Set(cars.map((c) => c.brand))], [cars]);
  const categories = ["all", "sports", "convertible", "luxury", "suv"];

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Header />
      <section className="px-4 pb-20 pt-32 md:px-6 xl:px-10">
        <div className="container mx-auto">
          <div className="rounded-[36px] border border-white/10 bg-[#0b0b0b] p-8 md:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a14a]">Our fleet</p>
            <h1 className="mt-4 text-4xl font-extrabold uppercase tracking-[-0.04em] md:text-6xl">
              Luxury, sports and SUV
              <span className="block text-white/35">cars for rent in Kyiv</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/60 md:text-base">
              Explore our premium collection, filter by category or brand, and book the perfect car for business,
              travel, events, or pure driving pleasure.
            </p>
          </div>

          <div className="mt-10 rounded-[32px] border border-white/10 bg-[#0b0b0b] p-6 md:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/45">Categories</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-5 py-3 text-[11px] font-bold uppercase tracking-[0.22em] transition ${
                    activeCategory === cat
                      ? "bg-[#c9a14a] text-black"
                      : "border border-white/12 text-white/65 hover:border-[#c9a14a] hover:text-white"
                  }`}
                >
                  {cat === "all" ? "All cars" : cat}
                </button>
              ))}
            </div>

            <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/45">Brands</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={() => setActiveBrand("all")}
                className={`rounded-full px-5 py-3 text-[11px] font-bold uppercase tracking-[0.22em] transition ${
                  activeBrand === "all"
                    ? "bg-white text-black"
                    : "border border-white/12 text-white/65 hover:border-[#c9a14a] hover:text-white"
                }`}
              >
                All brands
              </button>
              {allBrands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => setActiveBrand(brand)}
                  className={`rounded-full px-5 py-3 text-[11px] font-bold uppercase tracking-[0.22em] transition ${
                    activeBrand === brand
                      ? "bg-white text-black"
                      : "border border-white/12 text-white/65 hover:border-[#c9a14a] hover:text-white"
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          {filteredCars.length === 0 && (
            <p className="mt-16 text-center text-sm text-white/50">No cars found for the selected filters.</p>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default FleetPage;
