import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Facebook, Globe, Instagram, Menu, Phone, Search, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const leftLinks = [
    { href: "/", label: "Home" },
    { href: "/fleet", label: "Our Fleet" },
    { href: "/fleet", label: "Brands" },
  ];

  const rightLinks = [
    { href: "/about", label: "Services" },
    { href: "/about", label: "Blog" },
    { href: "/contact", label: "FAQs" },
    { href: "/contact", label: "Contact Us" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-[#87827b]/90 backdrop-blur-xl py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 xl:px-10">
        <div className="hidden items-center justify-between xl:flex">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 text-[#d3ad57]">
              {[Facebook, Instagram, Globe, Phone].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d3ad57]/50 text-[#d3ad57] transition hover:bg-[#d3ad57] hover:text-black"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>

            <nav className="flex items-center gap-7">
              {leftLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`text-[12px] font-semibold ${
                    location.pathname === link.href ? "text-[#d3ad57]" : "text-white"
                  } transition hover:text-[#d3ad57]`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link to="/" className="flex items-center gap-3">
            <div className="rounded-[10px] border border-white/25 px-3 py-2 text-lg font-extrabold tracking-[0.35em] text-white">
              FIRST
            </div>
          </Link>

          <div className="flex items-center gap-7">
            <nav className="flex items-center gap-7">
              {rightLinks.map((link) => (
                <Link key={link.label} to={link.href} className="text-[12px] font-semibold text-white transition hover:text-[#d3ad57]">
                  {link.label}
                </Link>
              ))}
            </nav>
            <a
              href="tel:+380000000000"
              className="rounded-full bg-[#d3ad57] px-6 py-3 text-[12px] font-bold text-white transition hover:bg-[#e3bf70]"
            >
              Call Now
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between xl:hidden">
          <Link to="/" className="rounded-[10px] border border-white/25 px-3 py-2 text-lg font-extrabold tracking-[0.35em] text-white">
            FIRST
          </Link>
          <button onClick={() => setIsOpen(!isOpen)} className="text-white" aria-label="Toggle menu">
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="mt-4 rounded-[24px] border border-white/10 bg-[#2d2b2a]/95 p-6 xl:hidden">
            <nav className="flex flex-col gap-4">
              {[...leftLinks, ...rightLinks].map((link) => (
                <Link key={link.label} to={link.href} onClick={() => setIsOpen(false)} className="text-sm text-white">
                  {link.label}
                </Link>
              ))}
            </nav>
            <a href="tel:+380000000000" className="mt-5 inline-flex rounded-full bg-[#d3ad57] px-5 py-3 text-sm font-bold text-white">
              Call Now
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
