import React, { useState, useEffect, useCallback } from "react";
import { useData } from "@/hooks/use-data";
import { dataService } from "@/lib/data-service";
import { Edit2, Plus, Trash2, X, Image as ImageIcon, Upload, GripVertical, Star } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

const AdminPage = () => {
  const { t } = useTranslation();
  const { cars, refreshCars } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [currentCar, setCurrentCar] = useState<any | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [exchangeRate, setExchangeRate] = useState<number>(40);

  useEffect(() => {
    fetch("https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=USD&json")
      .then(res => res.json())
      .then(data => data?.[0]?.rate && setExchangeRate(data[0].rate))
      .catch(() => console.error("Rate fetch failed"));
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin") setIsLoggedIn(true);
    else toast.error(t("admin.login_error"));
  };

  const handleEdit = (car: any) => {
    setCurrentCar(car);
    setIsEditing(true);
  };

  const handleAddNew = () => {
    setCurrentCar({
      name: "",
      brand: "",
      category: "sports",
      image_url: "",
      price_usd: 0,
      price_uah: 0,
      seats: 2,
      fuel: "Petrol",
      transmission: "Automatic",
      description: "",
      is_featured: false,
      is_luxury: false,
      is_suv: false,
    });
    setIsEditing(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm(t("admin.delete_confirm"))) {
      await dataService.deleteCar(id);
      refreshCars();
      toast.success(t("admin.delete_success"));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await dataService.upsertCar(currentCar);
    toast.success(t("admin.save_changes"));
    setIsEditing(false);
    refreshCars();
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setCurrentCar(prev => ({ ...prev, image_url: ev.target?.result as string }));
      reader.readAsDataURL(file);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505] p-4 text-white">
        <form onSubmit={handleLogin} className="w-full max-w-md rounded-[24px] border border-white/10 bg-[#111] p-8">
          <h1 className="mb-6 text-center text-2xl font-bold">{t("admin.login_title")}</h1>
          <input type="password" className="w-full rounded-full border border-white/10 bg-white/5 px-6 py-4" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className="mt-4 w-full rounded-full bg-[#d3ad57] py-4 font-bold">{t("admin.login_button")}</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] p-8 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold">{t("admin.fleet_management")}</h1>
          <button onClick={handleAddNew} className="flex gap-2 rounded-full bg-[#d3ad57] px-6 py-3 font-bold hover:bg-[#c49b46]">
            <Plus className="h-5 w-5" /> {t("admin.add_new")}
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {cars.map((car) => (
            <div key={car.id} className="group relative rounded-[22px] border border-white/10 bg-[#111] p-4">
              <div className="absolute left-3 top-3 z-10 cursor-grab bg-black/50 p-1.5 rounded-lg text-white/50"><GripVertical /></div>
              <img src={car.image_url} className="h-40 w-full object-cover rounded-xl mb-4" />
              <h3 className="font-bold">{car.name}</h3>
              <div className="flex gap-2 mt-2">
                <button onClick={() => handleEdit(car)} className="p-2 rounded-full bg-white/5"><Edit2 className="h-4 w-4" /></button>
                <button onClick={() => handleDelete(car.id)} className="p-2 rounded-full bg-white/5"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
            <form onSubmit={handleSave} className="w-full max-w-lg bg-[#111] p-8 rounded-[32px] border border-white/10 space-y-4">
                <input className="w-full rounded-full bg-white/5 px-6 py-3" placeholder="Name" value={currentCar.name} onChange={(e) => setCurrentCar({...currentCar, name: e.target.value})} />
                <input className="w-full rounded-full bg-white/5 px-6 py-3" placeholder="Brand" value={currentCar.brand} onChange={(e) => setCurrentCar({...currentCar, brand: e.target.value})} />
                <button type="submit" className="w-full rounded-full bg-[#d3ad57] py-4 font-bold">Save</button>
            </form>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
