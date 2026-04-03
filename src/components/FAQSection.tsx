import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Can tourists rent a luxury car in Dubai?", a: "Yes, tourists can rent with passport, visit visa, home country driving license, and IDP where required." },
  { q: "What documents are required for booking?", a: "Tourists need passport, visit visa, and driving license. UAE residents need Emirates ID and valid UAE license." },
  { q: "Is no-deposit car rental available?", a: "Selected cars may be available without deposit, depending on the vehicle, rental period, and booking approval." },
  { q: "Do you offer delivery in Dubai?", a: "Yes, we offer free delivery across Dubai including hotels, residences, Marina, Downtown, Palm Jumeirah, and airport." },
  { q: "What is included in the rental price?", a: "Full booking details including insurance, mileage, and pricing are confirmed before final approval." },
  { q: "Is insurance included?", a: "Standard insurance is included where applicable. Additional coverage options may be available." },
];

const FAQSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Frequently Asked <span className="gold-text">Questions</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-body text-muted-foreground">
            Everything you need to know before renting your luxury car in Dubai.
          </p>
        </div>

        <Accordion type="single" collapsible className="mt-12">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border-border">
              <AccordionTrigger className="font-body text-sm font-medium text-foreground hover:text-primary">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-sm leading-relaxed text-muted-foreground">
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
