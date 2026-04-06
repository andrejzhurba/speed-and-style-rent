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
  const [isDraggingFile, setIsDraggingFile] = useState(false);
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
    if (password === "admin") {
      setIsLoggedIn(true);
      toast.success(t("admin.login_success"));
    } else {
      toast.error(t("admin.login_error"));
    }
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
      try {
        await dataService.deleteCar(id);
        refreshCars();
        toast.success(t("admin.delete_success"));
      } catch {
        toast.error("Помилка при видаленні");
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCar || !currentCar.name || !currentCar.brand) {
      toast.error(t("admin.required_fields"));
      return;
    }

    try {
      await dataService.upsertCar(currentCar);
      toast.success(t("admin.save_changes"));
      setIsEditing(false);
      setCurrentCar(null);
      refreshCars();
    } catch (error) {
      toast.error("Помилка при збереженні в БД");
    }
  };

  const handleFileDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        handleFileChange(file);
    }
  }, []);

  const handleFileChange = async (file: File) => {
    try {
      const url = await dataService.uploadImage(file);
      setCurrentCar((prev: any) => ({ ...prev, image_url: url }));
      toast.success(t("admin.image_success"));
    } catch (e) {
      toast.error("Помилка завантаження зображення");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505] p-4 text-white">
        <div className="w-full max-w-md rounded-[24px] border border-white/10 bg-[#111] p-8">
          <h1 className="mb-6 text-center text-2xl font-bold">{t("admin.login_title")}</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder={t("admin.password_placeholder")}
              className="w-full rounded-full border border-white/10 bg-white/5 px-6 py-4 outline-none focus:border-[#d3ad57]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="w-full rounded-full bg-[#d3ad57] py-4 font-bold transition hover:bg-[#c49b46]">
              {t("admin.login_button")}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] p-8 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-bold">{t("admin.fleet_management")}</h1>
            <p className="text-white/60">{t("admin.reorder_hint")}</p>
          </div>
          <button
            onClick={handleAddNew}
            className="flex items-center justify-center gap-2 rounded-full bg-[#d3ad57] px-6 py-3 font-bold transition hover:bg-[#c49b46]"
          >
            <Plus className="h-5 w-5" />
            {t("admin.add_new")}
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cars.map((car: any) => (
            <div key={car.id} className="group relative overflow-hidden rounded-[22px] border border-white/10 bg-[#111] transition-all">
              {(car.is_featured || car.is_luxury || car.is_suv) && (
                <div className="absolute right-3 top-3 z-10 rounded-full bg-[#d3ad57] p-1.5 text-black shadow-lg">
                  <Star className="h-4 w-4 fill-current" />
                </div>
              )}
              <div className="h-48 overflow-hidden">
                <img src={car.image_url || 'https://images.unsplash.com/photo-1503376780353-7e6692767b70'} alt={car.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <h3 className="font-bold">{car.name}</h3>
                <p className="text-sm text-white/60">{car.brand} • {car.category}</p>
                <div className="mt-4 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[#d3ad57] font-bold">{car.price_usd}$</span>
                    <span className="text-white/40 text-sm">{car.price_uah} грн</span>
                  </div>
                  <div className="flex justify-end gap-2 mt-2">
                    <button onClick={() => handleEdit(car)} className="rounded-full bg-white/5 p-2 transition hover:bg-white/10 hover:text-[#d3ad57]"><Edit2 className="h-4 w-4" /></button>
                    <button onClick={() => handleDelete(car.id)} className="rounded-full bg-white/5 p-2 transition hover:bg-red-500/10 hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isEditing && currentCar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[32px] border border-white/10 bg-[#111] p-8 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">{currentCar.id ? t("admin.edit_car") : t("admin.add_new")}</h2>
              <button onClick={() => setIsEditing(false)} className="rounded-full bg-white/5 p-2 hover:bg-white/10"><X className="h-6 w-6" /></button>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">{t("admin.car_name")}</label>
                  <input required className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-[#d3ad57]" placeholder={t("admin.car_name")} value={currentCar.name} onChange={(e) => setCurrentCar({...currentCar, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">{t("admin.brand")}</label>
                  <input required className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-[#d3ad57]" placeholder={t("admin.brand")} value={currentCar.brand} onChange={(e) => setCurrentCar({...currentCar, brand: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">{t("admin.price_usd")}</label>
                  <input required type="number" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-[#d3ad57]" placeholder={t("admin.price_usd")} value={currentCar.price_usd} onChange={(e) => setCurrentCar({...currentCar, price_usd: Number(e.target.value), price_uah: Math.round(Number(e.target.value) * exchangeRate)})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">{t("admin.price_uah")}</label>
                  <input required type="number" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-[#d3ad57]" placeholder={t("admin.price_uah")} value={currentCar.price_uah} onChange={(e) => setCurrentCar({...currentCar, price_uah: Number(e.target.value)})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">{t("admin.fuel_type")}</label>
                  <select className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-white outline-none focus:border-[#d3ad57]" value={currentCar.fuel} onChange={(e) => setCurrentCar({...currentCar, fuel: e.target.value})}>
                    <option className="bg-[#111] text-white" value="Petrol">{t("admin.petrol")}</option>
                    <option className="bg-[#111] text-white" value="Hybrid">{t("admin.hybrid")}</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">{t("admin.transmission")}</label>
                  <select className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-white outline-none focus:border-[#d3ad57]" value={currentCar.transmission} onChange={(e) => setCurrentCar({...currentCar, transmission: e.target.value})}>
                    <option className="bg-[#111] text-white" value="Automatic">{t("admin.automatic")}</option>
                    <option className="bg-[#111] text-white" value="Manual">{t("admin.manual")}</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">{t("admin.seats")}</label>
                  <input required type="number" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-[#d3ad57]" placeholder={t("admin.seats")} value={currentCar.seats} onChange={(e) => setCurrentCar({...currentCar, seats: Number(e.target.value)})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">{t("admin.category")}</label>
                  <select className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-white outline-none focus:border-[#d3ad57]" value={currentCar.category} onChange={(e) => setCurrentCar({...currentCar, category: e.target.value})}>
                    <option className="bg-[#111] text-white" value="sports">{t("categories.sports")}</option>
                    <option className="bg-[#111] text-white" value="luxury">{t("categories.luxury")}</option>
                    <option className="bg-[#111] text-white" value="suv">{t("categories.suv")}</option>
                    <option className="bg-[#111] text-white" value="convertible">{t("categories.convertible")}</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <button type="button" onClick={() => setCurrentCar({ ...currentCar, is_featured: !currentCar.is_featured })} className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${currentCar.is_featured ? "bg-[#d3ad57] text-black" : "bg-white/10 text-white/40"}`}>
                    <Star className={`h-5 w-5 ${currentCar.is_featured ? "fill-current" : ""}`} />
                  </button>
                  <p className="text-[10px] font-bold uppercase tracking-wider">{t("admin.featured_section")}</p>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <button type="button" onClick={() => setCurrentCar({ ...currentCar, is_luxury: !currentCar.is_luxury })} className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${currentCar.is_luxury ? "bg-[#d3ad57] text-black" : "bg-white/10 text-white/40"}`}>
                    <Star className={`h-5 w-5 ${currentCar.is_luxury ? "fill-current" : ""}`} />
                  </button>
                  <p className="text-[10px] font-bold uppercase tracking-wider">{t("admin.luxury_section")}</p>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <button type="button" onClick={() => setCurrentCar({ ...currentCar, is_suv: !currentCar.is_suv })} className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${currentCar.is_suv ? "bg-[#d3ad57] text-black" : "bg-white/10 text-white/40"}`}>
                    <Star className={`h-5 w-5 ${currentCar.is_suv ? "fill-current" : ""}`} />
                  </button>
                  <p className="text-[10px] font-bold uppercase tracking-wider">{t("admin.suv_section")}</p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">{t("admin.image_label")}</label>
                <div onDragOver={(e) => { e.preventDefault(); setIsDraggingFile(true); }} onDragLeave={() => setIsDraggingFile(false)} onDrop={handleFileDrop} className={`relative flex h-40 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-all ${isDraggingFile ? "border-[#d3ad57] bg-[#d3ad57]/10" : "border-white/10 bg-white/5 hover:border-white/20"}`}>
                  {currentCar.image_url ? (
                    <img src={currentCar.image_url} className="h-full w-full object-contain rounded-xl" alt="Preview" />
                  ) : (
                    <><Upload className="h-10 w-10 text-white/20" /><p className="mt-2 text-sm text-white/40">{t("admin.image_hint")}</p></>
                  )}
                  <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && handleFileChange(e.target.files[0])} className="absolute inset-0 cursor-pointer opacity-0" />
                </div>
              </div>

              <textarea rows={4} className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-[#d3ad57]" placeholder={t("admin.description")} value={currentCar.description || ""} onChange={(e) => setCurrentCar({...currentCar, description: e.target.value})} />

              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsEditing(false)} className="flex-1 rounded-full bg-white/5 py-4 font-bold">{t("admin.cancel")}</button>
                <button type="submit" className="flex-1 rounded-full bg-[#d3ad57] py-4 font-bold">{t("admin.save_changes")}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
