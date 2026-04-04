import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import backgroundImg from "@/assets/imgi_121_Screenshot-2026-03-26-at-10.18.14-AM-scaled-1.webp";

const HowItWorks = () => {
  const { t } = useTranslation();

  const steps = [
    {
      title: t("how_it_works.step1_title"),
      text: t("how_it_works.step1_text"),
    },
    {
      title: t("how_it_works.step2_title"),
      text: t("how_it_works.step2_text"),
    },
    {
      title: t("how_it_works.step3_title"),
      text: t("how_it_works.step3_text"),
    },
  ];

  return (
    <section className="relative overflow-hidden px-4 py-24 text-white md:px-6 xl:px-10">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImg}
          alt="Background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />
      </div>

      <div className="container relative z-10 mx-auto">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-black uppercase tracking-tight md:text-5xl lg:text-6xl">
            {t("how_it_works.title")}
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-white/80 md:text-base">
            {t("how_it_works.subtitle")}
          </p>

          <div className="mt-12 space-y-10">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#d3ad57] bg-[#d3ad57]/10 text-[#d3ad57]">
                  <ChevronRight className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
