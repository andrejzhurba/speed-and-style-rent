import { Instagram, MessageCircle, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";

const SocialSection = () => {
  const { t } = useTranslation();

  const socialCards = [
    {
      title: t("social.updates"),
      text: t("social.updates_desc"),
      icon: Instagram,
      action: t("social.follow"),
      link: "https://instagram.com",
    },
    {
      title: t("social.whatsapp"),
      text: t("social.whatsapp_desc"),
      icon: MessageCircle,
      action: t("social.chat"),
      link: "https://wa.me/yournumber",
    },
    {
      title: t("social.call"),
      text: t("social.call_desc"),
      icon: Phone,
      action: t("social.call_now"),
      link: "tel:+yournumber",
    },
  ];

  return (
    <section className="bg-white px-4 py-24 text-[#333] md:px-6 xl:px-10">
      <div className="container mx-auto rounded-[48px] border border-[#e8dfd1] bg-[#fdfaf3] p-10 md:p-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d3ad57]">Stay connected</p>
          <h2 className="text-4xl font-bold uppercase tracking-tight text-[#333] md:text-5xl lg:text-6xl">
            {t("social.title")}
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {socialCards.map((card) => (
            <a 
              key={card.title} 
              href={card.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[32px] border border-[#e8dfd1] bg-white p-10 transition-all hover:border-[#d3ad57] hover:shadow-xl"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fdfaf3] text-[#d3ad57] transition-colors group-hover:bg-[#d3ad57] group-hover:text-white">
                <card.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-8 text-xl font-bold uppercase tracking-tight text-[#333]">{card.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#655f58]">{card.text}</p>
              <div className="mt-8 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-[#d3ad57]">
                {card.action}
                <div className="h-px w-6 bg-[#d3ad57]/40 transition-all group-hover:w-10"></div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialSection;
