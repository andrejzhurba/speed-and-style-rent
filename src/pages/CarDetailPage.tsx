import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Fuel, MessageCircle, Phone, Settings2, ShieldCheck, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { cars } from "@/data/cars";

const CarDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const car = cars.find((c) => c.id === id);

  if (!car) {
    return (
      <div className="min-h-screen bg-[#050505] text-white">
        <Header />
        <div className="flex min-h-[60vh] items-center justify-center pt-24">
          <div className="text-center">
            <h1 className="text-3xl font-bold uppercase">Car not found</h1>
            <Link to="/fleet" className="mt-4 inline-block text-sm text-[#c9a14a] underline">
              Back to fleet
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Header />
      <section className="px-4 pb-20 pt-32 md:px-6 xl:px-10">
        <div className="container mx-auto">
          <Link
            to="/fleet"
            className="mb-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55 transition hover:text-[#c9a14a]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to fleet
          </Link>

          <div className="grid gap-10 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="overflow-hidden rounded-[36px] border border-white/10 bg-[#0b0b0b]">
              <img src={car.image} alt={car.name} width={1200} height={800} className="h-full w-full object-cover" />
            </div>

            <div className="rounded-[36px] border border-white/10 bg-[#0b0b0b] p-8 md:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#c9a14a]/35 bg-[#c9a14a]/12 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#e2c27e]">
                  {car.brand}
                </span>
                {!car.deposit && (
                  <span className="rounded-full bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-black">
                    No deposit required
                  </span>
                )}
              </div>

              <h1 className="mt-5 text-4xl font-extrabold uppercase tracking-[-0.04em] md:text-5xl">{car.name}</h1>
              <p className="mt-5 text-sm leading-7 text-white/62 md:text-base">{car.description}</p>

              <div className="mt-8 grid grid-cols-3 gap-4 rounded-[28px] border border-white/8 bg-black/20 p-5">
                <div className="text-center">
                  <Users className="mx-auto h-5 w-5 text-[#c9a14a]" />
                  <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/40">Seats</p>
                  <p className="mt-1 text-sm font-semibold">{car.seats}</p>
                </div>
                <div className="text-center">
                  <Fuel className="mx-auto h-5 w-5 text-[#c9a14a]" />
                  <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/40">Fuel</p>
                  <p className="mt-1 text-sm font-semibold">{car.fuel}</p>
                </div>
                <div className="text-center">
                  <Settings2 className="mx-auto h-5 w-5 text-[#c9a14a]" />
                  <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/40">Gearbox</p>
                  <p className="mt-1 text-sm font-semibold">{car.transmission}</p>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {car.specs.map((spec) => (
                  <div key={spec.label} className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">{spec.label}</p>
                    <p className="mt-2 text-lg font-bold uppercase tracking-[0.02em]">{spec.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[28px] border border-white/10 bg-black/20 p-6">
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-black text-white">{car.price} AED</span>
                  <span className="pb-1 text-sm uppercase tracking-[0.18em] text-white/45">per day</span>
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm text-white/65">
                  <ShieldCheck className="h-4 w-4 text-[#c9a14a]" />
                  24/7 support and delivery assistance across Dubai
                </div>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href="tel:+971545199543"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a14a] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-black transition hover:bg-[#d9b464]"
                >
                  <Phone className="h-4 w-4" /> Call to book
                </a>
                <a
                  href={`https://api.whatsapp.com/send?phone=971545199543&text=${encodeURIComponent(`Hi, I'd like to rent the ${car.name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white transition hover:border-[#c9a14a] hover:text-[#c9a14a]"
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
