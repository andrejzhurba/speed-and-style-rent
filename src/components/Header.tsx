import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Facebook, Instagram, Menu, Phone, X } from "lucide-react";
import { useTranslation } from "react-i18next";

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "uk" : "en";
    i18n.changeLanguage(newLang);
  };

  const leftLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/fleet", label: t("nav.fleet"), disabled: true },
    { href: "/fleet", label: t("nav.brands"), disabled: true },
  ];

  const rightLinks = [
    { href: "/about", label: t("nav.services"), disabled: true },
    { href: "/about", label: t("nav.blog"), disabled: true },
    { href: "/contact", label: t("nav.faqs"), disabled: true },
    { href: "/contact", label: t("nav.contact"), disabled: true },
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
              <a href="#" className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d3ad57]/50 text-[#d3ad57] transition hover:bg-[#d3ad57] hover:text-black">
                <Facebook className="h-3.5 w-3.5" />
              </a>
              <a href="#" className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d3ad57]/50 text-[#d3ad57] transition hover:bg-[#d3ad57] hover:text-black">
                <Instagram className="h-3.5 w-3.5" />
              </a>
              <button
                onClick={toggleLanguage}
                className="flex h-7 w-12 items-center justify-center rounded-full border border-[#d3ad57]/50 text-[10px] font-bold uppercase text-[#d3ad57] transition hover:bg-[#d3ad57] hover:text-black"
              >
                {i18n.language === "en" ? "UA" : "EN"}
              </button>
              <a href="tel:+380000000000" className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d3ad57]/50 text-[#d3ad57] transition hover:bg-[#d3ad57] hover:text-black">
                <Phone className="h-3.5 w-3.5" />
              </a>
            </div>

            <nav className="flex items-center gap-7">
              {leftLinks.map((link) => (
                link.disabled ? (
                  <span
                    key={link.label}
                    className="text-[12px] font-semibold text-white/40 cursor-not-allowed"
                  >
                    {link.label}
                  </span>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`text-[12px] font-semibold ${
                      location.pathname === link.href ? "text-[#d3ad57]" : "text-white"
                    } transition hover:text-[#d3ad57]`}
                  >
                    {link.label}
                  </Link>
                )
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
                link.disabled ? (
                  <span
                    key={link.label}
                    className="text-[12px] font-semibold text-white/40 cursor-not-allowed"
                  >
                    {link.label}
                  </span>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`text-[12px] font-semibold ${
                      location.pathname === link.href ? "text-[#d3ad57]" : "text-white"
                    } transition hover:text-[#d3ad57]`}
                  >
                    {link.label}
                  </Link>
                )
              ))}
            </nav>
            <a
              href="tel:+380000000000"
              className="rounded-full bg-[#d3ad57] px-6 py-3 text-[12px] font-bold text-white transition hover:bg-[#e3bf70]"
            >
              {t("nav.call_now")}
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between xl:hidden">
          <Link to="/" className="rounded-[10px] border border-white/25 px-3 py-2 text-lg font-extrabold tracking-[0.35em] text-white">
            FIRST
          </Link>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="flex h-7 w-12 items-center justify-center rounded-full border border-white/25 text-[10px] font-bold uppercase text-white transition hover:bg-white hover:text-black"
            >
              {i18n.language === "en" ? "UA" : "EN"}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-white" aria-label="Toggle menu">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="mt-4 rounded-[24px] border border-white/10 bg-[#2d2b2a]/95 p-6 xl:hidden">
            <nav className="flex flex-col gap-4">
              {[...leftLinks, ...rightLinks].map((link) => (
                link.disabled ? (
                  <span
                    key={link.label}
                    className="text-sm text-white/40 cursor-not-allowed"
                  >
                    {link.label}
                  </span>
                ) : (
                  <Link 
                    key={link.label} 
                    to={link.href} 
                    onClick={() => setIsOpen(false)} 
                    className={`text-sm ${location.pathname === link.href ? "text-[#d3ad57]" : "text-white"}`}
                  >
                    {link.label}
                  </Link>
                )
              ))}
            </nav>
            <button disabled className="mt-5 inline-flex rounded-full bg-[#d3ad57] px-5 py-3 text-sm font-bold text-white opacity-50 cursor-not-allowed">
              {t("nav.call_now")}
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
