import { Link } from "react-router-dom";
import catSports from "@/assets/cat-sports.jpg";
import catConvertible from "@/assets/cat-convertible.jpg";
import catLuxury from "@/assets/cat-luxury.jpg";
import catSuv from "@/assets/cat-suv.jpg";
import carTesla from "@/assets/car-bmw.jpg";

const categoryData = [
  { id: "sports", name: "Sports", image: catSports },
  { id: "convertible", name: "Convertible", image: catConvertible },
  { id: "luxury", name: "Luxury", image: catLuxury },
  { id: "suv", name: "SUV", image: catSuv },
  { id: "electric", name: "Electric", image: carTesla },
];

const CategoriesSection = () => {
  return (
    <section className="bg-[#efefef] px-4 py-24 text-[#1f1f1f] md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-medium tracking-[-0.03em] md:text-5xl">Choose Your Drive</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-black/60 md:text-base">
            Explore our collection and select the category that suits your style.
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
                  className="h-auto max-h-[95px] w-auto max-w-full object-contain drop-shadow-[0_18px_20px_rgba(0,0,0,0.16)] transition duration-300 group-hover:scale-105"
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
