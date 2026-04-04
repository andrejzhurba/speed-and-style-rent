import { Link } from "react-router-dom";
import { Star } from "lucide-react";

const Footer = () => {
  const usefulLinks = [
    "Ferrari Hire Dubai",
    "Monthly Car Rental",
    "Car Without a Deposit",
    "SUV Car Rental",
    "Airport Transfer Car Rental",
    "Drive Now, Pay Later",
    "About Us",
    "Contact Us",
  ];

  return (
    <footer className="bg-[#1a1a1a] px-4 py-16 text-white md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#d3ad57] text-xl font-bold text-black">
                F
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-black tracking-wider">FIRST</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#d3ad57]">SUPER CAR RENTAL</span>
              </div>
            </div>
            <div className="mt-8 space-y-4">
              <h4 className="font-bold">First Supercar Rental</h4>
              <p className="max-w-xs text-sm leading-relaxed text-white/60">
                Luxury, sports, SUV, and supercar rental in Dubai with fast booking, free delivery, and premium customer support.
              </p>
            </div>
          </div>

          {/* Contact & Google Rating */}
          <div className="space-y-8 text-center lg:text-left">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-white/50">Contact</h4>
              <p className="mt-4 text-xl font-bold">+971 54 519 9543</p>
              <p className="mt-2 text-sm text-white/60">
                Azizi Riviera 46 Shop 26 - Dubai - <br /> United Arab Emirates
              </p>
            </div>
            
            <div className="flex flex-col items-center lg:items-start">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#4285F4]">G</span>
                <span className="text-2xl font-bold text-[#EA4335]">o</span>
                <span className="text-2xl font-bold text-[#FBBC05]">o</span>
                <span className="text-2xl font-bold text-[#4285F4]">g</span>
                <span className="text-2xl font-bold text-[#34A853]">l</span>
                <span className="text-2xl font-bold text-[#EA4335]">e</span>
              </div>
              <div className="mt-2 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[#FBBC05] text-[#FBBC05]" />
                ))}
              </div>
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/50">Useful Links</h4>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {usefulLinks.map((link) => (
                <li key={link}>
                  <Link to="#" className="text-sm text-white/70 transition hover:text-[#d3ad57]">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-white/10">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3611.234567890123!2d55.3012345!3d25.1812345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDEwJzUzLjQiTiA1NcKwMTgnMDUuNCJF!5e0!3m2!1sen!2sae!4v1234567890123!5m2!1sen!2sae"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="First Super Car Rental Location"
          ></iframe>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between border-t border-white/10 pt-8 text-[11px] uppercase tracking-widest text-white/30 md:flex-row">
          <p>© {new Date().getFullYear()} First Super Car Rental. All rights reserved.</p>
          <div className="mt-4 flex gap-6 md:mt-0">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
