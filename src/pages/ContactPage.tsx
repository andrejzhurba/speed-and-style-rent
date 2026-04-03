import { useState } from "react";
import { toast } from "sonner";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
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
    <div className="min-h-screen bg-background">
      <Header />
      <section className="section-padding pt-32">
        <div className="container mx-auto">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h1 className="font-display text-4xl font-bold md:text-5xl">
                Contact <span className="gold-text">Us</span>
              </h1>
              <p className="mt-6 font-body leading-relaxed text-muted-foreground">
                Ready to book your dream car? Get in touch with our team 24/7.
              </p>

              <div className="mt-10 flex flex-col gap-6">
                <a href="tel:+971545199543" className="flex items-center gap-4 font-body text-foreground transition-colors hover:text-primary">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  +971 54 519 9543
                </a>
                <a href="mailto:info@elitedrive.ae" className="flex items-center gap-4 font-body text-foreground transition-colors hover:text-primary">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  info@elitedrive.ae
                </a>
                <div className="flex items-center gap-4 font-body text-foreground">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  Dubai, United Arab Emirates
                </div>
                <a
                  href="https://api.whatsapp.com/send?phone=971545199543&text=Hi%2C%20I%E2%80%99d%20like%20to%20see%20your%20available%20luxury%20cars."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 font-body text-foreground transition-colors hover:text-primary"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <MessageCircle className="h-5 w-5 text-primary" />
                  </div>
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-lg border border-border bg-card p-8">
              <h2 className="font-display text-2xl font-bold">Send a Message</h2>
              <div className="mt-6 flex flex-col gap-4">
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
                <textarea
                  placeholder="Your Message *"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="resize-none rounded-sm border border-border bg-secondary px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  maxLength={1000}
                  required
                />
                <button
                  type="submit"
                  className="gold-gradient rounded-sm px-8 py-3.5 font-body text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ContactPage;
