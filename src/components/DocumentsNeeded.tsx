import { useTranslation } from "react-i18next";
import { User, Globe } from "lucide-react";
import backgroundImg from "@/assets/imgi_104_Screenshot-2026-03-26-at-10.18.14-AM-scaled-1.webp";

const DocumentsNeeded = () => {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden px-4 py-24 text-white md:px-6 xl:px-10">
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImg}
          alt="Background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75 backdrop-blur-[2px]" />
      </div>

      <div className="container relative z-10 mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d3ad57]">Requirements</p>
          <h2 className="text-4xl font-bold tracking-[-0.03em] text-white md:text-[42px] lg:text-[48px]">
            {t("documents.title")}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-[15px] leading-relaxed text-white/80 md:text-base">
            {t("documents.subtitle")}
          </p>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-6">
          <div className="group flex flex-col justify-center rounded-[28px] border border-white/10 bg-black/40 p-10 transition-all hover:border-[#d3ad57] hover:bg-black/60 backdrop-blur-sm" style={{ width: "386.66px", height: "200.5px" }}>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d3ad57]/20 text-[#d3ad57] transition-colors group-hover:bg-[#d3ad57] group-hover:text-black">
                <Globe className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">{t("documents.tourists")}</h3>
            </div>
            <p className="text-[14px] leading-relaxed text-white/60">
              {t("documents.tourist_list")}
            </p>
          </div>

          <div className="group flex flex-col justify-center rounded-[28px] border border-white/10 bg-black/40 p-10 transition-all hover:border-[#d3ad57] hover:bg-black/60 backdrop-blur-sm" style={{ width: "386.66px", height: "200.5px" }}>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d3ad57]/20 text-[#d3ad57] transition-colors group-hover:bg-[#d3ad57] group-hover:text-black">
                <User className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">{t("documents.residents")}</h3>
            </div>
            <p className="text-[14px] leading-relaxed text-white/60">
              {t("documents.resident_list")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DocumentsNeeded;
