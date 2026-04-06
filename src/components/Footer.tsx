import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  const usefulLinks = [
    { label: t("footer.links.ferrari"), to: "#" },
    { label: t("footer.links.audi"), to: "#" },
    { label: t("footer.links.aston_martin"), to: "#" },
    { label: t("footer.links.bentley"), to: "#" },
    { label: t("footer.links.bmw"), to: "#" },
    { label: t("footer.links.cadillac"), to: "#" },
    { label: t("footer.links.lamborghini"), to: "#" },
    { label: t("footer.links.mclaren"), to: "#" },
    { label: t("footer.links.mercedes"), to: "#" },
    { label: t("footer.links.range_rover"), to: "#" },
    { label: t("footer.links.rolls_royce"), to: "#" },
    { label: t("footer.links.maserati"), to: "#" },
    { label: t("footer.links.monthly"), to: "#" },
    { label: t("footer.links.no_deposit"), to: "#" },
    { label: t("footer.links.suv"), to: "#" },
    { label: t("footer.links.airport"), to: "#" },
    { label: t("footer.links.pay_later"), to: "#" },
    { label: t("footer.links.about"), to: "/about", disabled: true },
    { label: t("footer.links.contact"), to: "/contact", disabled: true },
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
                {t("footer.description")}
              </p>
            </div>
          </div>

          {/* Contact & Google Rating */}
          <div className="space-y-8 text-center lg:text-left">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-white/50">{t("footer.contact_info")}</h4>
              <p className="mt-4 text-xl font-bold">+38 000 000 0000</p>
              <div className="mt-2 text-sm text-white/60">
                <p>Україна, Київ</p>
                <p>Столичне шосе, 103</p>
                <p>ТРЦ Атмосфера</p>
              </div>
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
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/50">{t("footer.quick_links")}</h4>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {usefulLinks.map((link) => (
                <li key={link.label}>
                  {(link as any).disabled ? (
                    <span className="text-sm text-white/30 cursor-not-allowed">
                      {link.label}
                    </span>
                  ) : (
                    <Link to={link.to} className="text-sm text-white/70 transition hover:text-[#d3ad57]">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-white/10">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2545.567!2d30.5477!3d50.3411!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4c8f999999999%3A0x9999999999999999!2sAtmosfera%20Mall!5e0!3m2!1suk!2sua!4v1712220000000!5m2!1suk!2sua"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={t("nav.home")}
          ></iframe>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between border-t border-white/10 pt-8 text-[11px] uppercase tracking-widest text-white/30 md:flex-row">
          <p>© {new Date().getFullYear()} First Super Car Rental. {t("footer.rights")}</p>
          <div className="mt-4 flex gap-6 md:mt-0">
            <Link to="#" className="hover:text-white">{t("footer.privacy")}</Link>
            <Link to="#" className="hover:text-white">{t("footer.terms")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
