import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import howItWorksImg from "@/assets/HowItWorks.png";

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
    <section className="bg-black px-4 py-24 text-white md:px-6 xl:px-10">
      <div className="container mx-auto">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div className="max-w-xl">
            <h2 className="text-4xl font-black uppercase tracking-tight md:text-5xl lg:text-6xl">
              {t("how_it_works.title")}
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-white/60 md:text-base">
              {t("how_it_works.subtitle")}
            </p>

            <div className="mt-12 space-y-10">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-white/20 text-white">
                    <ChevronRight className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold uppercase tracking-tight">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/50">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]">
            <img
              src={howItWorksImg}
              alt="How It Works"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
