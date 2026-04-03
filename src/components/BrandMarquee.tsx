const brands = [
  "Ferrari",
  "Lamborghini",
  "Bentley",
  "Rolls-Royce",
  "Porsche",
  "McLaren",
  "Mercedes",
  "BMW",
  "Aston Martin",
  "Range Rover",
];

const BrandMarquee = () => {
  return (
    <section className="border-y border-white/10 bg-[#050505] px-4 py-14 md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mb-8 flex flex-col items-center justify-center text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a14a]">Top brands available</p>
          <h2 className="mt-4 text-3xl font-extrabold uppercase tracking-[-0.04em] text-white md:text-5xl">
            Drive the world’s most
            <span className="block text-white/35">wanted luxury cars</span>
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0b0b] py-8">
          <div className="brand-marquee flex items-center gap-12 whitespace-nowrap px-8 md:gap-20">
            {[...brands, ...brands, ...brands].map((brand, i) => (
              <span
                key={`${brand}-${i}`}
                className="text-3xl font-black uppercase tracking-[-0.04em] text-white/18 md:text-5xl"
              >
                {brand}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0b0b0b] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#0b0b0b] to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default BrandMarquee;
