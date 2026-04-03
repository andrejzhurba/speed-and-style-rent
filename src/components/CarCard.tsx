import { Link } from "react-router-dom";
import { Fuel, Gauge, Phone, Users } from "lucide-react";
import { type Car } from "@/data/cars";

interface CarCardProps {
  car: Car;
}

const CarCard = ({ car }: CarCardProps) => {
  return (
    <div className="group overflow-hidden rounded-[22px] border border-[#e8dfd1] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition duration-300 hover:-translate-y-1">
      <Link to={`/car/${car.id}`} className="block p-3 pb-0">
        <div className="overflow-hidden rounded-[18px] border border-[#eee7db] bg-[#faf8f4]">
          <img
            src={car.image}
            alt={car.name}
            loading="lazy"
            className="h-[220px] w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="px-5 pb-4 pt-4 text-[#2f2b28]">
        <h3 className="text-[24px] font-semibold tracking-[-0.03em]">{car.name}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#6e675f]">{car.description}</p>

        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#efe8dc] pt-4 text-[#8f846f]">
          <div className="text-center">
            <Users className="mx-auto h-4 w-4 text-[#caa24e]" />
            <p className="mt-1 text-xs">{car.seats} Seats</p>
          </div>
          <div className="text-center">
            <Fuel className="mx-auto h-4 w-4 text-[#caa24e]" />
            <p className="mt-1 text-xs">{car.fuel}</p>
          </div>
          <div className="text-center">
            <Gauge className="mx-auto h-4 w-4 text-[#caa24e]" />
            <p className="mt-1 text-xs">{car.transmission}</p>
          </div>
        </div>

        <div className="mt-5 flex items-end justify-between gap-4 border-t border-[#efe8dc] pt-4">
          <div>
            <div className="flex items-end gap-1 text-[#caa24e]">
              <span className="text-3xl font-bold leading-none">{car.price} AED</span>
              <span className="pb-1 text-xs text-[#7a7267]">Per Day</span>
            </div>
            {!car.deposit && <p className="mt-1 text-xs text-[#9b9287]">No Deposit Required</p>}
          </div>
          <div className="rounded-full border border-[#e6dccf] px-3 py-1 text-xs text-[#a89e92]">AED ▾</div>
        </div>
      </div>

      <div className="grid grid-cols-2 overflow-hidden border-t border-[#e8dfd1]">
        <a
          href="tel:+380000000000"
          className="flex items-center justify-center gap-2 bg-[#caa24e] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#d8b15c]"
        >
          <Phone className="h-4 w-4" />
          Call
        </a>
        <a
          href={`https://api.whatsapp.com/send?phone=380000000000&text=${encodeURIComponent(`Hi, I'd like to rent the ${car.name}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#20ba5a]"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
};

export default CarCard;
