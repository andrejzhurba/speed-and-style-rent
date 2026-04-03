import { Link } from "react-router-dom";
import { Users, Fuel, Settings2 } from "lucide-react";
import { type Car } from "@/data/cars";

interface CarCardProps {
  car: Car;
}

const CarCard = ({ car }: CarCardProps) => {
  return (
    <Link
      to={`/car/${car.id}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/30 hover-gold"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          loading="lazy"
          width={800}
          height={600}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold text-foreground">{car.name}</h3>
        <p className="mt-2 line-clamp-2 font-body text-sm text-muted-foreground">{car.description}</p>

        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5 text-primary" /> {car.seats} Seats
          </span>
          <span className="flex items-center gap-1">
            <Fuel className="h-3.5 w-3.5 text-primary" /> {car.fuel}
          </span>
          <span className="flex items-center gap-1">
            <Settings2 className="h-3.5 w-3.5 text-primary" /> {car.transmission}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <div>
            <span className="font-display text-xl font-bold text-primary">{car.price} AED</span>
            <span className="font-body text-xs text-muted-foreground"> / day</span>
          </div>
          {!car.deposit && (
            <span className="rounded-full bg-primary/10 px-3 py-1 font-body text-xs font-medium text-primary">
              No Deposit
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default CarCard;
