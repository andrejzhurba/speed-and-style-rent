import { brands } from "@/data/cars";

const BrandMarquee = () => {
  return (
    <section className="overflow-hidden border-y border-border bg-secondary py-8">
      <div className="brand-marquee flex items-center gap-16 whitespace-nowrap">
        {[...brands, ...brands].map((brand, i) => (
          <span
            key={`${brand}-${i}`}
            className="font-display text-xl font-semibold text-muted-foreground/40 transition-colors hover:text-primary"
          >
            {brand}
          </span>
        ))}
      </div>
    </section>
  );
};

export default BrandMarquee;
