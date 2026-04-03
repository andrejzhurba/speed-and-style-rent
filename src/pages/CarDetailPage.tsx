import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Users, Fuel, Settings2, Phone, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { cars } from "@/data/cars";

const CarDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const car = cars.find((c) => c.id === id);

  if (!car) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex min-h-[60vh] items-center justify-center pt-24">
          <div className="text-center">
            <h1 className="font-display text-3xl font-bold">Car Not Found</h1>
            <Link to="/fleet" className="mt-4 inline-block font-body text-primary underline">
              Back to Fleet
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="section-padding pt-28">
        <div className="container mx-auto">
          <Link
            to="/fleet"
            className="mb-8 inline-flex items-center gap-2 font-body text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Fleet
          </Link>

          <div className="grid gap-10 lg:grid-cols-2">
            <div className="overflow-hidden rounded-lg">
              <img
                src={car.image}
                alt={car.name}
                width={800}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <span className="font-body text-xs font-medium uppercase tracking-widest text-primary">
                {car.brand}
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">{car.name}</h1>

              <div className="mt-4 flex items-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-primary" /> {car.seats} Seats
                </span>
                <span className="flex items-center gap-1.5">
                  <Fuel className="h-4 w-4 text-primary" /> {car.fuel}
                </span>
                <span className="flex items-center gap-1.5">
                  <Settings2 className="h-4 w-4 text-primary" /> {car.transmission}
                </span>
              </div>

              <p className="mt-6 font-body leading-relaxed text-muted-foreground">{car.description}</p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {car.specs.map((spec) => (
                  <div key={spec.label} className="rounded-lg border border-border bg-card p-4">
                    <p className="font-body text-xs text-muted-foreground">{spec.label}</p>
                    <p className="mt-1 font-display text-lg font-semibold">{spec.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-3xl font-bold text-primary">{car.price} AED</span>
                  <span className="font-body text-sm text-muted-foreground">per day</span>
                </div>
                {!car.deposit && (
                  <p className="mt-1 font-body text-sm text-primary">No Deposit Required</p>
                )}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="tel:+971545199543"
                  className="gold-gradient flex items-center gap-2 rounded-sm px-8 py-3.5 font-body text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Phone className="h-4 w-4" /> Call to Book
                </a>
                <a
                  href={`https://api.whatsapp.com/send?phone=971545199543&text=${encodeURIComponent(`Hi, I'd like to rent the ${car.name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-sm border border-foreground/20 px-8 py-3.5 font-body text-sm font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default CarDetailPage;
