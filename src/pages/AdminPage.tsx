import React, { useState, useEffect, useCallback } from "react";
import { useData } from "@/hooks/use-data";
import { dataService } from "@/lib/data-service";
import { Edit2, Plus, Trash2, X, Upload, GripVertical, Star } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

const AdminPage = () => {
  const { t } = useTranslation();
  const { cars, refreshCars } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [currentCar, setCurrentCar] = useState<any | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [exchangeRate, setExchangeRate] = useState<number>(40);

  useEffect(() => {
    const fetchRate = async () => {
      try {
        const response = await fetch("https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=USD&json");
        const data = await response.json();
        if (data?.[0]?.rate) setExchangeRate(data[0].rate);
      } catch (error) {
        console.error("Rate fetch failed:", error);
      }
    };
    fetchRate();
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin") setIsLoggedIn(true);
    else toast.error(t("admin.login_error"));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dataService.upsertCar(currentCar);
      toast.success(t("admin.save_changes"));
      setIsEditing(false);
      refreshCars();
    } catch (error) {
      toast.error("Failed to save car");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm(t("admin.delete_confirm"))) {
      await dataService.deleteCar(id);
      refreshCars();
      toast.success(t("admin.delete_success"));
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505] p-4 text-white">
        <form onSubmit={handleLogin} className="w-full max-w-sm space-y-4 rounded-3xl bg-[#111] p-8 border border-white/10">
          <h1 className="text-center text-xl font-bold">{t("admin.login_title")}</h1>
          <input type="password" className="w-full rounded-full bg-white/5 px-6 py-4 outline-none" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className="w-full rounded-full bg-[#d3ad57] py-4 font-bold">{t("admin.login_button")}</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] p-8 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">{t("admin.fleet_management")}</h1>
          <button onClick={() => { setCurrentCar({ category: "sports", fuel: "Petrol", transmission: "Automatic" }); setIsEditing(true); }} className="rounded-full bg-[#d3ad57] px-6 py-3 font-bold hover:bg-[#c49b46]">{t("admin.add_new")}</button>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {cars.map((car) => (
            <div key={car.id} className="rounded-2xl border border-white/10 bg-[#111] p-4">
              <img src={car.image_url || 'https://images.unsplash.com/photo-1503376780353-7e6692767b70'} className="h-32 w-full object-cover rounded-lg mb-4" />
              <h3 className="font-bold">{car.name}</h3>
              <div className="flex gap-2 mt-2">
                <button onClick={() => { setCurrentCar(car); setIsEditing(true); }} className="rounded-full p-2 bg-white/5"><Edit2 className="h-4 w-4" /></button>
                <button onClick={() => handleDelete(car.id)} className="rounded-full p-2 bg-white/5 text-red-400"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
            <form onSubmit={handleSave} className="w-full max-w-lg bg-[#111] p-8 rounded-3xl border border-white/10 space-y-4">
                <input className="w-full rounded-full bg-white/5 px-6 py-3" placeholder="Name" value={currentCar.name || ""} onChange={(e) => setCurrentCar({...currentCar, name: e.target.value})} />
                <input className="w-full rounded-full bg-white/5 px-6 py-3" placeholder="Brand" value={currentCar.brand || ""} onChange={(e) => setCurrentCar({...currentCar, brand: e.target.value})} />
                <button type="submit" className="w-full rounded-full bg-[#d3ad57] py-4 font-bold">{t("admin.save_changes")}</button>
            </form>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
