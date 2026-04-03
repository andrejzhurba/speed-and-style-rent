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
    <section className="bg-[#050505] px-4 py-20 md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a14a]">What our customers say</p>
          <h2 className="text-4xl font-extrabold uppercase tracking-[-0.04em] text-white md:text-6xl">
            Trusted by clients
            <span className="block text-white/35">across Dubai</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {reviews.map((review) => (
            <div key={review.name} className="rounded-[28px] border border-white/10 bg-[#0d0d0d] p-8">
              <div className="flex gap-1 text-[#c9a14a]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-white/68">“{review.text}”</p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-white">{review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
