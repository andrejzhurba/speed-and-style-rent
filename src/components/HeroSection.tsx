import { Calendar } from "lucide-react";
import { useTranslation } from "react-i18next";

const heroVideo = "/hero-video.mp4";
const heroFallback = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2000&auto=format&fit=crop";

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-[#050505] pt-24 text-white md:pt-28 xl:pt-32">
      <div className="absolute inset-0">
        <video className="h-full w-full object-cover" autoPlay muted loop playsInline poster={heroFallback}>
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#8f8a83]/58" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(137,131,123,0.58)_0%,rgba(121,116,109,0.32)_38%,rgba(25,22,20,0.50)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#050505] to-transparent" />
      </div>

      <div className="relative w-full max-w-[1400px] px-4 pb-20 md:px-6 xl:mx-auto xl:px-10 xl:pb-24">
        <div className="min-h-[72vh] pt-20 xl:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-[-0.04em] text-white md:text-6xl xl:text-[64px]">
              {t("hero.title")}
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-base text-white/90 md:text-lg">
              {t("hero.subtitle")}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-white/92">
              {[
                t("hero.features.delivery"),
                t("hero.features.tourist"),
                t("hero.features.deposit"),
                t("hero.features.support"),
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#d3ad57]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button className="rounded-full bg-[#d3ad57] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#e3bf70]">
                {t("hero.cta.rent")}
              </button>
              <button className="rounded-full border border-white/35 bg-transparent px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10">
                {t("hero.cta.contact")}
              </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 -mt-8 rounded-[30px] border border-white/10 bg-[#2b2a29] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.45)] md:p-8 xl:px-10 xl:py-8">
          <div className="grid gap-5 xl:grid-cols-[240px_repeat(5,minmax(0,1fr))_140px] xl:items-end xl:gap-4">
            <div>
              <p className="text-[17px] font-bold leading-[1.35] text-white md:text-[20px]">
                {t("hero.booking.title")}
              </p>
            </div>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">{t("hero.booking.name")} <span className="text-[#d3ad57]">*</span></span>
              <input type="text" placeholder={t("hero.booking.name_placeholder")} className="h-12 w-full rounded-full border border-white/18 bg-[#322f2e] px-5 text-sm text-white placeholder:text-white/45 outline-none" />
            </label>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">{t("hero.booking.email")} <span className="text-[#d3ad57]">*</span></span>
              <input type="email" placeholder={t("hero.booking.email_placeholder")} className="h-12 w-full rounded-full border border-white/18 bg-[#322f2e] px-5 text-sm text-white placeholder:text-white/45 outline-none" />
            </label>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">{t("hero.booking.phone")}</span>
              <input type="tel" placeholder={t("hero.booking.phone_placeholder")} className="h-12 w-full rounded-full border border-white/18 bg-[#322f2e] px-5 text-sm text-white placeholder:text-white/45 outline-none" />
            </label>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">{t("hero.booking.date_from")}</span>
              <div className="flex h-12 items-center rounded-full border border-white/18 bg-[#322f2e] px-5 text-sm text-white/65">
                <Calendar className="mr-2 h-4 w-4" />
                MM/DD/YY
              </div>
            </label>

            <label className="block space-y-2">
              <span className="text-[13px] font-medium text-white/92">{t("hero.booking.date_to")}</span>
              <div className="flex h-12 items-center rounded-full border border-white/18 bg-[#322f2e] px-5 text-sm text-white/65">
                <Calendar className="mr-2 h-4 w-4" />
                MM/DD/YY
              </div>
            </label>

            <button className="h-12 rounded-full bg-[#d3ad57] px-7 text-sm font-bold text-white transition hover:bg-[#e3bf70] xl:mb-0.5">
              {t("hero.booking.button")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
