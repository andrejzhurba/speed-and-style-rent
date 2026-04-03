import { useState } from "react";
import { toast } from "sonner";

const BookingStrip = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", dateFrom: "", dateTo: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Please fill in required fields");
      return;
    }
    toast.success("Booking request sent! We'll contact you shortly.");
    setForm({ name: "", email: "", phone: "", dateFrom: "", dateTo: "" });
  };

  return (
    <section className="relative z-20 -mt-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="glass-card rounded-lg p-6 md:p-8">
          <div className="grid items-end gap-6 md:grid-cols-6">
            <div className="md:col-span-1">
              <h3 className="font-display text-lg font-semibold text-foreground">
                Need To Rent a <span className="gold-text">Luxury Car?</span>
              </h3>
            </div>
            <form onSubmit={handleSubmit} className="grid gap-4 md:col-span-5 md:grid-cols-5">
              <input
                type="text"
                placeholder="Your Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-sm border border-border bg-secondary px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                maxLength={100}
                required
              />
              <input
                type="email"
                placeholder="Your Email *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="rounded-sm border border-border bg-secondary px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                maxLength={255}
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="rounded-sm border border-border bg-secondary px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                maxLength={20}
              />
              <input
                type="date"
                placeholder="Date From"
                value={form.dateFrom}
                onChange={(e) => setForm({ ...form, dateFrom: e.target.value })}
                className="rounded-sm border border-border bg-secondary px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                className="gold-gradient rounded-sm px-6 py-3 font-body text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90"
              >
                Book Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingStrip;
