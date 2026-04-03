import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#050505] px-4 pb-10 pt-20 md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9a14a] text-[11px] font-bold text-[#c9a14a]">S</div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-[0.25em] text-white">SPEED&amp;STYLE</span>
                <span className="text-[10px] uppercase tracking-[0.45em] text-white/45">Luxury Car Rental Dubai</span>
              </div>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/60">
              Premium service, trusted booking support, and a fleet of luxury cars built for Dubai lifestyle,
              business travel, and unforgettable driving moments.
            </p>
            <div className="mt-6 flex gap-3 text-white/65">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 transition hover:border-[#c9a14a] hover:text-[#c9a14a]">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.24em] text-white">Quick links</h4>
            <div className="mt-6 flex flex-col gap-4 text-sm text-white/60">
              <Link to="/" className="transition hover:text-[#c9a14a]">Home</Link>
              <Link to="/fleet" className="transition hover:text-[#c9a14a]">Fleet</Link>
              <Link to="/about" className="transition hover:text-[#c9a14a]">About</Link>
              <Link to="/contact" className="transition hover:text-[#c9a14a]">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.24em] text-white">Categories</h4>
            <div className="mt-6 flex flex-col gap-4 text-sm text-white/60">
              <Link to="/fleet?category=sports" className="transition hover:text-[#c9a14a]">Sports cars</Link>
              <Link to="/fleet?category=convertible" className="transition hover:text-[#c9a14a]">Convertible cars</Link>
              <Link to="/fleet?category=luxury" className="transition hover:text-[#c9a14a]">Luxury cars</Link>
              <Link to="/fleet?category=suv" className="transition hover:text-[#c9a14a]">SUV cars</Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.24em] text-white">Contact info</h4>
            <div className="mt-6 space-y-5 text-sm text-white/60">
              <a href="tel:+971545199543" className="flex items-start gap-3 transition hover:text-[#c9a14a]">
                <Phone className="mt-1 h-4 w-4 text-[#c9a14a]" />
                <span>+971 54 519 9543</span>
              </a>
              <a href="mailto:info@speedandstyle.ae" className="flex items-start gap-3 transition hover:text-[#c9a14a]">
                <Mail className="mt-1 h-4 w-4 text-[#c9a14a]" />
                <span>info@speedandstyle.ae</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 text-[#c9a14a]" />
                <span>Business Bay, Dubai, United Arab Emirates</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-[11px] uppercase tracking-[0.22em] text-white/35 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Speed &amp; Style Rent. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/terms" className="transition hover:text-white">Terms</Link>
            <Link to="/privacy" className="transition hover:text-white">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
