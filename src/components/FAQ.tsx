import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HOME_FAQS as faqs } from "@/seo/faqs";

const FAQ = () => {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <h2 className="text-4xl sm:text-5xl font-extrabold leading-[1.02] mb-6">Questions, answered</h2>
          <p className="text-muted-foreground mb-6">
            Anything else, message us on{" "}
            <a href="https://wa.me/2348165884235" target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline underline-offset-4">
              WhatsApp
            </a>
            . We reply day and night.
          </p>
          <Link to="/faq" className="font-semibold underline underline-offset-4">
            All questions by city
          </Link>
        </div>

        <Accordion type="single" collapsible className="lg:col-span-8 border-t border-border">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b border-border">
              <AccordionTrigger className="text-left hover:no-underline py-6 font-display text-lg sm:text-xl font-bold">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent forceMount className="text-muted-foreground text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
