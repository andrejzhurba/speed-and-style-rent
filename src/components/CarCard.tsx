import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, Users, Fuel, Settings } from "lucide-react";
import { useTranslation } from "react-i18next";

interface CarCardProps {
  car: any;
}

const CarCard = ({ car }: CarCardProps) => {
  const { t } = useTranslation();
  const [currency, setCurrency] = useState<"USD" | "UAH">("USD");

  return (
    <div 
      className="group flex flex-col justify-between overflow-hidden bg-white transition-all duration-350 ease-in-out"
      style={{
        borderRadius: '22px',
        border: '1px solid #e6e6e6',
        boxShadow: '0px 0px 9px -2px rgba(0,0,0,.5)',
        width: '100%',
        height: '600px'
      }}
    >
      <div className="flex flex-col">
        <Link to={`/car/${car.id}`} className="block p-4 pb-0">
          <div className="overflow-hidden rounded-[11px]">
            <img
              src={car.image_url || 'https://images.unsplash.com/photo-1503376780353-7e6692767b70'}
              alt={car.name}
              loading="lazy"
              style={{ width: '100%', height: '242.91px' }}
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
        </Link>

        <div className="px-5 pb-4 pt-5 text-[#333]">
          <h3 className="text-[22px] font-bold tracking-tight">{car.name}</h3>
          <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-[#7a7a7a]">
            {car.description}
          </p>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#d0ad65]" />
              <span className="text-[13px] font-normal text-[#3b3b3b]">{car.seats} {t("car.seats")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Fuel className="h-4 w-4 text-[#d0ad65]" />
              <span className="text-[13px] font-normal text-[#3b3b3b]">
                {car.fuel === "Petrol" ? t("car.petrol") : car.fuel === "Hybrid" ? t("car.hybrid") : car.fuel}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Settings className="h-4 w-4 text-[#d0ad65]" />
              <span className="text-[13px] font-normal text-[#3b3b3b]">
                {car.transmission === "Automatic" ? t("car.automatic") : car.transmission === "Manual" ? t("car.manual_trans") : car.transmission}
              </span>
            </div>
          </div>

          <div className="mt-6 flex items-end justify-between border-t border-[#eee] pt-5">
            <div>
              <div className="flex items-baseline gap-1 text-[#d0ad65]">
                <span className="text-2xl font-bold leading-none">
                  {currency === "USD" ? `${car.price_usd || car.price || 0} $` : `${car.price_uah || 0} грн`}
                </span>
                <span className="text-[11px] font-medium text-[#7a7a7a]">{t("car.per_day")}</span>
              </div>
            </div>
            <button 
              onClick={() => setCurrency(currency === "USD" ? "UAH" : "USD")}
              className="rounded-md border border-[#e6e6e6] px-3 py-1.5 text-[11px] font-bold text-[#b3b2b2] transition hover:bg-[#fafafa]"
            >
              {currency} ▾
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2">
        <a
          href="tel:+380000000000"
          className="flex items-center justify-center gap-2 bg-[#d0ad65] py-4 text-[14px] font-bold text-white transition hover:bg-[#c49b46]"
        >
          <Phone className="h-4 w-4" />
          {t("nav.call_now")}
        </a>
        <a
          href={`https://api.whatsapp.com/send?phone=380000000000&text=Hi, I'd like to rent the ${car.name}.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#25D366] py-4 text-[14px] font-bold text-white transition hover:bg-[#20ba5a]"
        >
          <MessageCircle className="h-4 w-4" />
          {t("car.whatsapp")}
        </a>
      </div>
    </div>
  );
};

export default CarCard;
