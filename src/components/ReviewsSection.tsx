import { Star } from "lucide-react";

const reviews = [
  {
    name: "Alfredo R.",
    text: "Great service, quick communication, and the car arrived exactly on time. Smooth booking from start to finish.",
  },
  {
    name: "Angelo P.",
    text: "We have rented several times and the experience has always been excellent. Strong fleet, fair process, and professional team.",
  },
  {
    name: "Charles P.",
    text: "The car was spotless, the handover was fast, and the whole rental felt premium. Would book again without hesitation.",
  },
  {
    name: "Marvin G.",
    text: "Top-tier service and very responsive staff. The car selection is impressive and the process feels effortless.",
  },
];

const ReviewsSection = () => {
  return (
    <section className="bg-white px-4 py-24 text-[#333] md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d3ad57]">What our customers say</p>
          <h2 className="text-4xl font-bold uppercase tracking-[-0.03em] text-[#333] md:text-5xl lg:text-6xl">
            Trusted by clients
            <span className="block text-[#d3ad57]">across Kyiv</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {reviews.map((review) => (
            <div key={review.name} className="group rounded-[32px] border border-[#e8dfd1] bg-[#fdfaf3] p-8 transition-all hover:border-[#d3ad57] hover:bg-white hover:shadow-xl">
              <div className="flex gap-1 text-[#d3ad57]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-6 text-[15px] leading-relaxed text-[#655f58]">“{review.text}”</p>
              <div className="mt-8 flex items-center justify-between">
                <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#333]">{review.name}</p>
                <div className="h-px w-8 bg-[#d3ad57]/30"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
