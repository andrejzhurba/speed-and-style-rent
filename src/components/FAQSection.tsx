import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslation } from "react-i18next";

const faqs = [
  {
    q: "Can tourists rent a luxury car in Kyiv?",
    a: "Yes, tourists can rent a luxury car in Kyiv subject to document verification and booking approval.",
  },
  {
    q: "What documents are required for booking?",
    a: "Tourists typically need a passport, visit visa, home country driving license, and IDP where required. Ukraine residents usually need a passport (Internal or ID Card) and a valid Ukraine driving license.",
  },
  {
    q: "Is no-deposit car rental available?",
    a: "Selected cars may be available without deposit, depending on the vehicle, rental period, and booking approval.",
  },
  {
    q: "Do you offer delivery in Kyiv?",
    a: "Yes, we offer delivery across Kyiv, including hotels, residences, Obolon, Pechersk, Podil, Atmosfera Mall, and airport delivery by request.",
  },
  {
    q: "What is included in the rental price?",
    a: "The final rental price depends on the selected vehicle, rental duration, and booking terms. Full booking details are confirmed with you before final approval.",
  },
  {
    q: "Are mileage limits applied?",
    a: "Mileage allowance may vary depending on the selected vehicle and rental package. Any applicable extra mileage charges will be shared before confirmation.",
  },
  {
    q: "Is insurance included?",
    a: "Standard insurance may be included where applicable, and additional coverage options may be available depending on the vehicle and rental package.",
  },
  {
    q: "How can I confirm or modify my booking?",
    a: "You can contact our team directly on WhatsApp or through the contact form to confirm availability, discuss booking details, or request changes before final confirmation.",
  },
];

const FAQSection = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-white px-4 py-24 text-[#333] md:px-6 xl:px-10">
      <div className="container mx-auto max-w-4xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d3ad57]">First Supercar Rental</p>
          <h2 className="text-4xl font-bold tracking-[-0.03em] text-[#333] md:text-[42px] lg:text-[48px]">
            FAQs
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-[#655f58] md:text-base">
            Find clear answers about documents, delivery, deposit, mileage, insurance, and booking support before renting your luxury car in Kyiv.
          </p>
        </div>

        <Accordion type="single" collapsible className="mt-16 space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="rounded-[28px] border border-[#e8dfd1] bg-white px-8 transition-all hover:border-[#d3ad57]"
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
