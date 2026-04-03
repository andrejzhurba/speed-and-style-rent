import { Link } from "react-router-dom";
import catSports from "@/assets/cat-sports.jpg";
import catConvertible from "@/assets/cat-convertible.jpg";
import catLuxury from "@/assets/cat-luxury.jpg";
import catSuv from "@/assets/cat-suv.jpg";

const categoryData = [
  { id: "sports", name: "Sports", image: catSports },
  { id: "convertible", name: "Convertible", image: catConvertible },
  { id: "luxury", name: "Luxury", image: catLuxury },
  { id: "suv", name: "SUV", image: catSuv },
];

const CategoriesSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Choose Your <span className="gold-text">Drive</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-body text-muted-foreground">
            Explore our collection and select the category that suits your style.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categoryData.map((cat) => (
            <Link
              key={cat.id}
              to={`/fleet?category=${cat.id}`}
              className="group relative overflow-hidden rounded-lg hover-gold"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={cat.image}
                  alt={`${cat.name} cars for rent`}
                  loading="lazy"
                  width={600}
                  height={600}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-xl font-semibold text-foreground">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
