import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslation } from "react-i18next";

const FAQSection = () => {
  const { t } = useTranslation();

  const faqs = [
    { q: t("faq.q1"), a: t("faq.a1") },
    { q: t("faq.q2"), a: t("faq.a2") },
    { q: t("faq.q3"), a: t("faq.a3") },
    { q: t("faq.q4"), a: t("faq.a4") },
    { q: t("faq.q5"), a: t("faq.a5") },
    { q: t("faq.q6"), a: t("faq.a6") },
    { q: t("faq.q7"), a: t("faq.a7") },
    { q: t("faq.q8"), a: t("faq.a8") },
  ];

  return (
    <section className="bg-white px-4 py-24 text-[#333] md:px-6 xl:px-10">
      <div className="container mx-auto max-w-4xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d3ad57]">First Supercar Rental</p>
          <h2 className="text-4xl font-bold tracking-[-0.03em] text-[#333] md:text-[42px] lg:text-[48px]">
            {t("faq.title")}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-[#655f58] md:text-base">
            {t("faq.subtitle")}
          </p>
        </div>

        <Accordion type="single" collapsible className="mt-16 space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="rounded-[28px] border border-[#e8dfd1] bg-[#fdfaf3] px-8 transition-all hover:border-[#d3ad57]"
            >
              <AccordionTrigger className="py-6 text-left text-base font-bold uppercase tracking-tight text-[#333] hover:no-underline hover:text-[#d3ad57]">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="pb-8 text-[15px] leading-relaxed text-[#655f58]">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
