import { X, Upload } from "lucide-react";
import { useTranslation } from "react-i18next";

export const CarForm = ({ currentCar, setCurrentCar, onClose, onSave, onFileChange, exchangeRate }: any) => {
  const { t } = useTranslation();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-[#111] p-8 rounded-[32px] border border-white/10 space-y-4 max-h-[90vh] overflow-y-auto text-white">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">{currentCar.id ? t("admin.edit_car") : t("admin.add_new")}</h2>
          <button onClick={onClose}><X /></button>
        </div>
        
        <form onSubmit={onSave} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase text-white/50 mb-1">{t("admin.car_name")}</label>
              <input className="w-full rounded-full bg-white/5 px-6 py-3 border border-white/10" value={currentCar.name} onChange={(e) => setCurrentCar({...currentCar, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs uppercase text-white/50 mb-1">{t("admin.brand")}</label>
              <input className="w-full rounded-full bg-white/5 px-6 py-3 border border-white/10" value={currentCar.brand} onChange={(e) => setCurrentCar({...currentCar, brand: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs uppercase text-white/50 mb-1">{t("admin.price_usd")}</label>
              <input type="number" className="w-full rounded-full bg-white/5 px-6 py-3 border border-white/10" value={currentCar.price_usd} onChange={(e) => {
                const val = Number(e.target.value);
                setCurrentCar({...currentCar, price_usd: val, price_uah: Math.round(val * exchangeRate)});
              }} />
            </div>
            <div>
              <label className="block text-xs uppercase text-white/50">{t("admin.price_uah")}</label>
              <input type="number" className="w-full rounded-full bg-white/5 px-6 py-3 border border-white/10" value={currentCar.price_uah} onChange={(e) => setCurrentCar({...currentCar, price_uah: Number(e.target.value)})} />
            </div>
            <div>
              <label className="block text-xs uppercase text-white/50">{t("admin.fuel_type")}</label>
              <select className="w-full rounded-full bg-[#111] px-6 py-3 text-white border border-white/10" value={currentCar.fuel} onChange={(e) => setCurrentCar({...currentCar, fuel: e.target.value})}>
                <option className="bg-[#111] text-white" value="Petrol">{t("admin.petrol")}</option>
                <option className="bg-[#111] text-white" value="Hybrid">{t("admin.hybrid")}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase text-white/50">{t("admin.transmission")}</label>
              <select className="w-full rounded-full bg-[#111] px-6 py-3 text-white border border-white/10" value={currentCar.transmission} onChange={(e) => setCurrentCar({...currentCar, transmission: e.target.value})}>
                <option className="bg-[#111] text-white" value="Automatic">{t("admin.automatic")}</option>
                <option className="bg-[#111] text-white" value="Manual">{t("admin.manual")}</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-xs uppercase text-white/50 mb-1">{t("admin.seats")}</label>
            <input type="number" className="w-full rounded-full bg-white/5 px-6 py-3 border border-white/10" value={currentCar.seats} onChange={(e) => setCurrentCar({...currentCar, seats: Number(e.target.value)})} />
          </div>

          <div className="p-4 border-2 border-dashed border-white/10 rounded-2xl bg-white/5 text-center">
             {currentCar.image_url ? <img src={currentCar.image_url} className="h-20 mb-2 mx-auto"/> : <Upload className="mx-auto mb-2" />}
             <input type="file" onChange={(e) => e.target.files?.[0] && onFileChange(e.target.files[0])} />
          </div>

          <button type="submit" className="w-full rounded-full bg-[#d3ad57] py-4 font-bold text-black">Save</button>
        </form>
      </div>
    </div>
  );
};
