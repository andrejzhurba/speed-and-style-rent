import { Star } from "lucide-react";

const reviews = [
  { name: "Alfredo R.", text: "Great service! Quick to rectify issues and professional drivers. Both cars were in good condition." },
  { name: "Angelo P.", text: "We've rented multiple cars over 3 years. Outstanding experience every time. Highly recommend." },
  { name: "Charles P.", text: "Exceptional service from start to finish. The car was spotless, elegant, and performed flawlessly." },
  { name: "Marvin G.", text: "Top-tier experience! Amazing car selection, smooth and professional. Excellent communication and fair pricing." },
];

const ReviewsSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            What Our Clients <span className="gold-text">Say</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="mt-4 font-body text-sm leading-relaxed text-muted-foreground">"{r.text}"</p>
              <p className="mt-4 font-body text-sm font-semibold text-foreground">{r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
