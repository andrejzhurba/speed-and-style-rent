import { useState } from "react";
import { toast } from "sonner";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Message sent! We'll get back to you shortly.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Header />
      <section className="px-4 pb-20 pt-32 md:px-6 xl:px-10">
        <div className="container mx-auto grid gap-10 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[36px] border border-white/10 bg-[#0b0b0b] p-8 md:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a14a]">Contact us</p>
            <h1 className="mt-4 text-4xl font-extrabold uppercase tracking-[-0.04em] md:text-6xl">
              Book your car
              <span className="block text-white/35">with our team</span>
            </h1>
            <p className="mt-6 text-sm leading-7 text-white/62 md:text-base">
              Ready to reserve a luxury car in Dubai? Contact us any time — we will help with availability,
              pricing, documents, and delivery details.
            </p>

            <div className="mt-10 space-y-5 text-sm text-white/68">
              <a href="tel:+971545199543" className="flex items-start gap-3 transition hover:text-[#c9a14a]">
                <Phone className="mt-1 h-5 w-5 text-[#c9a14a]" />
                <span>+971 54 519 9543</span>
              </a>
              <a href="mailto:info@speedandstyle.ae" className="flex items-start gap-3 transition hover:text-[#c9a14a]">
                <Mail className="mt-1 h-5 w-5 text-[#c9a14a]" />
                <span>info@speedandstyle.ae</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-[#c9a14a]" />
                <span>Business Bay, Dubai, United Arab Emirates</span>
              </div>
              <a
                href="https://api.whatsapp.com/send?phone=971545199543&text=Hi%2C%20I%E2%80%99d%20like%20to%20see%20your%20available%20luxury%20cars."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition hover:text-[#25D366]"
              >
                <MessageCircle className="mt-1 h-5 w-5 text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-[36px] border border-white/10 bg-[#0b0b0b] p-8 md:p-10">
            <h2 className="text-2xl font-bold uppercase tracking-[0.02em]">Send a request</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <input
                type="text"
                placeholder="Your name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-full border border-white/10 bg-black/25 px-5 py-4 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-[#c9a14a] md:col-span-1"
                maxLength={100}
                required
              />
              <input
                type="email"
                placeholder="Your email *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="rounded-full border border-white/10 bg-black/25 px-5 py-4 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-[#c9a14a] md:col-span-1"
                maxLength={255}
                required
              />
              <input
                type="tel"
                placeholder="Phone number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="rounded-full border border-white/10 bg-black/25 px-5 py-4 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-[#c9a14a] md:col-span-2"
                maxLength={20}
              />
              <textarea
                placeholder="Tell us what car you want, dates, and location *"
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="resize-none rounded-[28px] border border-white/10 bg-black/25 px-5 py-4 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-[#c9a14a] md:col-span-2"
                maxLength={1000}
                required
              />
              <button
                type="submit"
                className="rounded-full bg-[#c9a14a] px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-black transition hover:bg-[#d9b464] md:col-span-2"
              >
                Send message
              </button>
            </div>
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ContactPage;
