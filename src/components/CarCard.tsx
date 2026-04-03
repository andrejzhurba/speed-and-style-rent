import { Link } from "react-router-dom";
import { Fuel, Gauge, MessageSquare, Users } from "lucide-react";
import { type Car } from "@/data/cars";

interface CarCardProps {
  car: Car;
}

const CarCard = ({ car }: CarCardProps) => {
  return (
    <div className="group overflow-hidden rounded-[30px] border border-white/10 bg-[#0b0b0b] transition duration-300 hover:-translate-y-1 hover:border-[#c9a14a]/35">
      <Link to={`/car/${car.id}`} className="relative block aspect-[16/12] overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/15 to-transparent" />
        <div className="absolute left-5 top-5 rounded-full border border-[#c9a14a]/35 bg-[#c9a14a]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#e2c27e]">
          {car.category}
        </div>
        {!car.deposit && (
          <div className="absolute right-5 top-5 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black">
            No deposit
          </div>
        )}
      </Link>

      <div className="p-7">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c9a14a]">{car.brand}</p>
          <h3 className="mt-2 text-[28px] font-bold uppercase tracking-[-0.04em] text-white">{car.name}</h3>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 rounded-[24px] border border-white/8 bg-black/25 p-4 text-center">
          <div>
            <Users className="mx-auto h-4 w-4 text-[#c9a14a]" />
            <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/45">Seats</p>
            <p className="mt-1 text-xs font-semibold text-white">{car.seats}</p>
          </div>
          <div>
            <Gauge className="mx-auto h-4 w-4 text-[#c9a14a]" />
            <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/45">Gearbox</p>
            <p className="mt-1 text-xs font-semibold text-white">{car.transmission}</p>
          </div>
          <div>
            <Fuel className="mx-auto h-4 w-4 text-[#c9a14a]" />
            <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/45">Fuel</p>
            <p className="mt-1 text-xs font-semibold text-white">{car.fuel}</p>
          </div>
        </div>

        <div className="mt-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">Starting from</p>
            <div className="mt-1 flex items-end gap-1">
              <span className="text-4xl font-black text-white">{car.price}</span>
              <span className="pb-1 text-xs uppercase tracking-[0.16em] text-white/45">AED/day</span>
            </div>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3">
          <a
            href={`https://api.whatsapp.com/send?phone=971545199543&text=${encodeURIComponent(`Hi, I'd like to rent the ${car.name}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#20ba5a]"
          >
            <MessageSquare className="h-4 w-4" />
            WhatsApp
          </a>
          <Link
            to={`/car/${car.id}`}
            className="inline-flex items-center justify-center rounded-full border border-white/15 px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition hover:border-[#c9a14a] hover:text-[#c9a14a]"
          >
            View details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
