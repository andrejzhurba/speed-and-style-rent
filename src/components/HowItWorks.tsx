import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import promoImg from "@/assets/imgi_104_Screenshot-2026-03-26-at-10.18.14-AM-scaled-1.webp";

// Import brand icons
import icon1 from "@/assets/Значки автомобилей/imgi_10_0d229f24-af55-4854-a9aa-8558be6bf034-14-1.webp";
import icon2 from "@/assets/Значки автомобилей/imgi_13_HD-wallpaper-bmw-logo-removebg-preview-2.webp";
import icon3 from "@/assets/Значки автомобилей/imgi_14_0d229f24-af55-4854-a9aa-8558be6bf034-3.webp";
import icon4 from "@/assets/Значки автомобилей/imgi_15_0d229f24-af55-4854-a9aa-8558be6bf034-16.webp";
import icon5 from "@/assets/Значки автомобилей/imgi_16_0d229f24-af55-4854-a9aa-8558be6bf034-18.webp";
import icon6 from "@/assets/Значки автомобилей/imgi_17_0d229f24-af55-4854-a9aa-8558be6bf034-12-1.webp";
import icon7 from "@/assets/Значки автомобилей/imgi_2_0d229f24-af55-4854-a9aa-8558be6bf034-4-1.webp";
import icon8 from "@/assets/Значки автомобилей/imgi_3_0d229f24-af55-4854-a9aa-8558be6bf034-13-1.webp";
import icon9 from "@/assets/Значки автомобилей/imgi_35_Porshe-Logo.webp";
import icon10 from "@/assets/Значки автомобилей/imgi_36_Rang-Rover-Logo-.webp";
import icon11 from "@/assets/Значки автомобилей/imgi_37_0d229f24-af55-4854-a9aa-8558be6bf034-15-1.webp";
import icon12 from "@/assets/Значки автомобилей/imgi_38_Bmw-logo.webp";
import icon13 from "@/assets/Значки автомобилей/imgi_40_0d229f24-af55-4854-a9aa-8558be6bf034-5-1.webp";
import icon14 from "@/assets/Значки автомобилей/imgi_8_0d229f24-af55-4854-a9aa-8558be6bf034-11-1.webp";
import icon15 from "@/assets/Значки автомобилей/imgi_9_0d229f24-af55-4854-a9aa-8558be6bf034-19.webp";

const brandIcons = [icon1, icon2, icon3, icon4, icon5, icon6, icon7, icon8, icon9, icon10, icon11, icon12, icon13, icon14, icon15];

const HowItWorks = () => {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-[#050505] text-white">
      <div className="absolute inset-0 z-0">
        <img
          src={promoImg}
          alt="Background"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-24 md:px-6 xl:px-10">
        <div className="flex flex-col items-center justify-between gap-12 lg:flex-row">
          <div className="w-full text-left lg:w-1/2">
            <h2 className="text-4xl font-black uppercase tracking-tight md:text-5xl lg:text-6xl">
              {t("how_it_works.title")}
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-white/80 md:text-base">
              {t("how_it_works.subtitle")}
            </p>

            <div className="mt-12 space-y-10">
              <div className="flex gap-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#d3ad57] bg-[#d3ad57]/10 text-[#d3ad57]">
                  <ChevronRight className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight">{t("how_it_works.step1_title")}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{t("how_it_works.step1_text")}</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#d3ad57] bg-[#d3ad57]/10 text-[#d3ad57]">
                  <ChevronRight className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight">{t("how_it_works.step2_title")}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{t("how_it_works.step2_text")}</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#d3ad57] bg-[#d3ad57]/10 text-[#d3ad57]">
                  <ChevronRight className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight">{t("how_it_works.step3_title")}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{t("how_it_works.step3_text")}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex w-full items-center justify-center lg:w-1/2 lg:justify-end">
            <div className="overflow-hidden rounded-[32px] border border-white/10 shadow-2xl">
              <img
                src={promoImg}
                alt="How It Works"
                style={{ width: "637.17px", height: "520px" }}
                className="max-w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-y border-white/10 bg-black py-8 overflow-hidden">
        <div className="brand-marquee flex items-center gap-12 whitespace-nowrap px-8 md:gap-20">
          {[...brandIcons, ...brandIcons, ...brandIcons].map((icon, i) => (
            <img
              key={i}
              src={icon}
              alt="Brand Icon"
              className="h-[150px] w-[200px] object-contain transition-all duration-300"
            />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black to-transparent" />
      </div>
    </section>
  );
};

export default HowItWorks;
