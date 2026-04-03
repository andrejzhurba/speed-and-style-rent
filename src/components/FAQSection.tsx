import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Can tourists rent a luxury car in Dubai?",
    a: "Yes. Tourists can rent with passport, visit visa, home country driving licence, and IDP where required.",
  },
  {
    q: "What documents are needed for booking?",
    a: "Tourists usually provide passport, visit visa, and driving licence. UAE residents provide Emirates ID and a valid UAE licence.",
  },
  {
    q: "Do you offer no-deposit rental?",
    a: "Yes, selected vehicles may be offered without deposit depending on the car, rental duration, and approval.",
  },
  {
    q: "Do you deliver the car in Dubai?",
    a: "Yes. We arrange free delivery across Dubai, including hotels, residences, airport, Marina, Downtown, and Palm Jumeirah.",
  },
  {
    q: "Is insurance included in the rental?",
    a: "Standard coverage is included where applicable. Full rental terms and available upgrades are confirmed before final booking.",
  },
];

const FAQSection = () => {
  return (
    <section className="bg-[#0a0a0a] px-4 py-20 md:px-6 xl:px-10">
      <div className="container mx-auto max-w-4xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a14a]">FAQ</p>
          <h2 className="text-4xl font-extrabold uppercase tracking-[-0.04em] text-white md:text-6xl">
            Frequently asked
            <span className="block text-white/35">questions</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/60 md:text-base">
            Everything clients usually want to know before renting a luxury car in Dubai.
          </p>
        </div>

        <Accordion type="single" collapsible className="mt-12 space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="rounded-[22px] border border-white/10 bg-[#050505] px-6"
            >
              <AccordionTrigger className="text-left text-sm font-semibold uppercase tracking-[0.08em] text-white hover:no-underline hover:text-[#c9a14a]">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-sm leading-7 text-white/60">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
