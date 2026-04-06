import { useState } from "react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

const BookingStrip = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", dateFrom: "", dateTo: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      toast.error(t("admin.required_fields"));
      return;
    }

    setLoading(true);
    try {
      // Replace with your actual Google Apps Script Web App URL
      const GOOGLE_SHEETS_URL = "https://script.google.com/macros/s/AKfycby-placeholder/exec";
      
      await fetch(GOOGLE_SHEETS_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      toast.success(t("contact.form.success"));
      setForm({ name: "", email: "", phone: "", dateFrom: "", dateTo: "" });
    } catch (error) {
      toast.error("Error sending request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative z-20 -mt-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="glass-card rounded-lg p-6 md:p-8 bg-[#2b2a29] border border-white/10">
          <div className="grid items-end gap-6 md:grid-cols-6">
            <div className="md:col-span-1">
              <h3 className="font-display text-lg font-semibold text-white">
                {t("hero.booking.title")}
              </h3>
            </div>
            <form onSubmit={handleSubmit} className="grid gap-4 md:col-span-5 md:grid-cols-5">
              <input
                type="text"
                placeholder={t("hero.booking.name_placeholder")}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-full border border-white/18 bg-[#322f2e] px-3 py-3 text-[13px] text-white placeholder:text-white/45 focus:border-[#d3ad57] focus:outline-none"
                required
              />
              <input
                type="email"
                placeholder={t("hero.booking.email_placeholder")}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="rounded-full border border-white/18 bg-[#322f2e] px-3 py-3 text-[13px] text-white placeholder:text-white/45 focus:border-[#d3ad57] focus:outline-none"
                required
              />
              <input
                type="tel"
                placeholder={t("hero.booking.phone_placeholder")}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="rounded-full border border-white/18 bg-[#322f2e] px-3 py-3 text-[13px] text-white placeholder:text-white/45 focus:border-[#d3ad57] focus:outline-none"
              />
              <input
                type="date"
                value={form.dateFrom}
                onChange={(e) => setForm({ ...form, dateFrom: e.target.value })}
                onClick={(e) => e.currentTarget.showPicker()}
                className="rounded-full border border-white/18 bg-[#322f2e] px-2 py-3 text-[12px] text-white focus:border-[#d3ad57] focus:outline-none invert dark:invert-0 cursor-pointer"
              />
              <button
                disabled={loading}
                type="submit"
                className="rounded-full bg-[#d3ad57] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#e3bf70] disabled:opacity-50"
              >
                {loading ? "..." : t("hero.booking.button")}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingStrip;
