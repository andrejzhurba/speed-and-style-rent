import { Calendar } from "lucide-react";
import { useTranslation } from "react-i18next";
import heroVideo from "@/assets/carpresentation_twBJsHGR.mp4";
import { useState } from "react";
import { toast } from "sonner";

import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date_from: "",
    date_to: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error(t("admin.required_fields"));
      return;
    }

    setLoading(true);
    try {
      // Replace with your actual Google Apps Script Web App URL
      const GOOGLE_SHEETS_URL = "https://script.google.com/macros/s/AKfycby-placeholder/exec";
      
      // We'll use fetch with no-cors if it's a simple redirect, 
      // but for better reliability, we use a service or properly configured CORS
      await fetch(GOOGLE_SHEETS_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      toast.success(t("contact.form.success"));
      setForm({ name: "", email: "", phone: "", date_from: "", date_to: "" });
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Error sending request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#050505] pt-24 text-white md:pt-28 xl:pt-32">
      <div className="absolute inset-0">
        <video 
          className="h-full w-full object-cover" 
          autoPlay 
          muted 
          loop 
          playsInline 
          poster={heroBg}
          preload="auto"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.3)_38%,rgba(0,0,0,0.7)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#050505] to-transparent" />
      </div>

      <div className="relative w-full max-w-[1400px] px-4 pb-20 md:px-6 xl:mx-auto xl:px-10 xl:pb-24">
        <div className="min-h-[72vh] pt-20 xl:pt-24">
          <div className="max-w-4xl text-left">
            <h1 className="text-4xl font-bold tracking-[-0.04em] text-white md:text-6xl xl:text-[64px]">
              {t("hero.title")}
            </h1>
            <p className="mt-4 max-w-3xl text-base text-white/90 md:text-lg">
              {t("hero.subtitle")}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-start gap-4 text-sm text-white/92">
              {[
                t("hero.features.delivery"),
                t("hero.features.tourist"),
                t("hero.features.deposit"),
                t("hero.features.support"),
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#d3ad57]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start justify-start gap-4 sm:flex-row">
              <button disabled className="rounded-full bg-[#d3ad57] px-8 py-4 text-sm font-bold text-white opacity-50 cursor-not-allowed">
                {t("hero.cta.rent")}
              </button>
              <button disabled className="rounded-full border border-white/35 bg-transparent px-8 py-4 text-sm font-bold text-white opacity-50 cursor-not-allowed">
                {t("hero.cta.contact")}
              </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 -mt-8 rounded-[30px] border border-white/10 bg-[#2b2a29] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.45)] md:p-8 xl:px-10 xl:py-8">
          <form onSubmit={handleSubmit} className="grid gap-5 xl:grid-cols-[240px_repeat(5,minmax(0,1fr))_140px] xl:items-end xl:gap-4">
            <div>
              <p className="text-[17px] font-bold leading-[1.35] text-white md:text-[20px]">
                {t("hero.booking.title")}
              </p>
            </div>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">{t("hero.booking.name")} <span className="text-[#d3ad57]">*</span></span>
              <input required type="text" placeholder={t("hero.booking.name_placeholder")} className="h-12 w-full rounded-full border border-white/18 bg-[#322f2e] px-5 text-sm text-white placeholder:text-white/45 outline-none" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
            </label>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">{t("hero.booking.email")} <span className="text-[#d3ad57]">*</span></span>
              <input required type="email" placeholder={t("hero.booking.email_placeholder")} className="h-12 w-full rounded-full border border-white/18 bg-[#322f2e] px-5 text-sm text-white placeholder:text-white/45 outline-none" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
            </label>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">{t("hero.booking.phone")}</span>
              <input required type="tel" placeholder={t("hero.booking.phone_placeholder")} className="h-12 w-full rounded-full border border-white/18 bg-[#322f2e] px-3 text-[13px] text-white placeholder:text-white/45 outline-none" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
            </label>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">{t("hero.booking.date_from")}</span>
              <div className="relative flex h-12 items-center rounded-full border border-white/18 bg-[#322f2e] px-3 text-[13px] text-white/65">
                <Calendar className="mr-1 h-4 w-4 shrink-0" />
                <input 
                  type="date" 
                  className="w-full bg-transparent outline-none invert dark:invert-0 text-[12px] cursor-pointer" 
                  value={form.date_from} 
                  onChange={(e) => setForm({...form, date_from: e.target.value})}
                  onClick={(e) => e.currentTarget.showPicker()}
                />
              </div>
            </label>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">{t("hero.booking.date_to")}</span>
              <div className="relative flex h-12 items-center rounded-full border border-white/18 bg-[#322f2e] px-3 text-[13px] text-white/65">
                <Calendar className="mr-1 h-4 w-4 shrink-0" />
                <input 
                  type="date" 
                  className="w-full bg-transparent outline-none invert dark:invert-0 text-[12px] cursor-pointer" 
                  value={form.date_to} 
                  onChange={(e) => setForm({...form, date_to: e.target.value})}
                  onClick={(e) => e.currentTarget.showPicker()}
                />
              </div>
            </label>

            <button disabled={loading} type="submit" className="h-12 rounded-full bg-[#d3ad57] px-7 text-sm font-bold text-white transition hover:bg-[#e3bf70] xl:mb-0.5 disabled:opacity-50">
              {loading ? "..." : t("hero.booking.button")}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
