import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Award, Clock3, Shield, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

const AboutPage = () => {
  const { t } = useTranslation();

  const stats = [
    { icon: Award, value: "500+", label: t("about.stats.cars") },
    { icon: Users, value: "300+", label: t("about.stats.clients") },
    { icon: Shield, value: "100%", label: t("about.stats.fleet") },
    { icon: Clock3, value: "24/7", label: t("about.stats.support") },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Header />
      <section className="px-4 pb-20 pt-32 md:px-6 xl:px-10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-10 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[36px] border border-white/10 bg-[#0b0b0b] p-8 md:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a14a]">{t("about.title")}</p>
              <h1 className="mt-4 text-4xl font-extrabold uppercase tracking-[-0.04em] md:text-6xl">
                {t("about.heading_main")}
                <span className="block text-white/35">{t("about.heading_sub")}</span>
              </h1>
              <p className="mt-6 text-sm leading-7 text-white/62 md:text-base">
                {t("about.description1")}
              </p>
              <p className="mt-4 text-sm leading-7 text-white/62 md:text-base">
                {t("about.description2")}
              </p>
            </div>

            <div className="rounded-[36px] border border-white/10 bg-[linear-gradient(180deg,#141414_0%,#0b0b0b_100%)] p-8 md:p-10">
              <h2 className="text-2xl font-bold uppercase tracking-[0.02em]">{t("about.why_choose_us")}</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-[24px] border border-white/10 bg-black/20 p-6 text-center">
                    <stat.icon className="mx-auto h-6 w-6 text-[#c9a14a]" />
                    <p className="mt-4 text-3xl font-black">{stat.value}</p>
                    <p className="mt-2 text-sm uppercase tracking-[0.18em] text-white/55">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-[36px] border border-white/10 bg-[#0b0b0b] p-8 md:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a14a]">{t("about.mission_title")}</p>
            <h2 className="mt-4 text-3xl font-extrabold uppercase tracking-[-0.04em] md:text-5xl">
              {t("about.mission_heading")}
              <span className="block text-white/35">{t("about.mission_sub")}</span>
            </h2>
            <p className="mt-6 max-w-4xl text-sm leading-7 text-white/62 md:text-base">
              {t("about.mission_description")}
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AboutPage;
