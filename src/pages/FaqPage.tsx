import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import { PAGE_IMAGES } from "@/lib/pageImages";
import ParallaxBg from "@/components/ParallaxBg";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Seo from "@/components/Seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HOME_FAQS } from "@/seo/faqs";
import { CITY_PAGES, SERVICE_PAGES, type Faq } from "@/seo/pages";
import { breadcrumbSchema, businessSchema, faqSchema, graph } from "@/seo/schema";

type FaqGroup = { id: string; heading: string; link?: string; faqs: Faq[] };

const GROUPS: FaqGroup[] = [
  { id: "general", heading: "Booking, prices and payment", faqs: HOME_FAQS },
  ...CITY_PAGES.map((page) => ({
    id: page.path.slice(1),
    heading: page.navLabel,
    link: page.path,
    faqs: page.faqs,
  })),
  ...SERVICE_PAGES.map((page) => ({
    id: page.path.slice(1),
    heading: page.navLabel,
    link: page.path,
    faqs: page.faqs,
  })),
];

// One FAQPage entry per question, even when two pages ask the same thing.
const ALL_FAQS = [
  ...new Map(GROUPS.flatMap((group) => group.faqs).map((faq) => [faq.question, faq])).values(),
];

const FaqPage = () => {
  return (
    <main className="min-h-screen">
      <Seo
        title="Car Hire FAQ: Lagos, Ibadan & South-West Nigeria | Safety Plus"
        description="Answers to common questions about Safety Plus Car Hire: prices, booking, airport transfers and car hire with a driver in Lagos, Ibadan, Abeokuta, Osogbo, Ilorin, Akure and Ekiti."
        path="/faq"
        jsonLd={graph(
          businessSchema(),
          faqSchema(ALL_FAQS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        )}
      />
      <Navbar />

      <section className="relative overflow-hidden bg-ink text-primary-foreground pt-28 sm:pt-36 pb-20 sm:pb-28 min-h-[78vh] lg:min-h-[88vh] flex flex-col justify-center">
        <ParallaxBg src={PAGE_IMAGES["prado-blue"]} priority />
        <div className="relative container mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-primary-foreground/70">
            <ol className="flex items-center gap-1">
              <li><Link to="/" className="hover:text-accent">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
              <li aria-current="page" className="text-primary-foreground">FAQ</li>
            </ol>
          </nav>
          <h1 className="text-4xl sm:text-5xl xl:text-7xl font-black leading-[0.98] mb-4">
            Car Hire Questions and Answers
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-3xl">
            Everything customers ask us about car hire with a driver in Lagos, Ibadan, Abeokuta,
            Osogbo, Ilorin, Akure and Ekiti.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-5 sm:px-8 space-y-12">
          <nav aria-label="FAQ topics" className="flex flex-wrap gap-2">
            {GROUPS.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="px-3 py-1 rounded-full bg-card border border-border text-sm hover:border-accent"
              >
                {group.heading}
              </a>
            ))}
          </nav>

          {GROUPS.map((group) => (
            <div key={group.id} id={group.id} className="scroll-mt-28">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <h2 className="text-2xl font-bold text-foreground">{group.heading}</h2>
                {group.link && (
                  <Link to={group.link} className="text-primary font-semibold hover:text-primary/80 text-sm">
                    Go to page →
                  </Link>
                )}
              </div>
              <Accordion type="single" collapsible className="space-y-3">
                {group.faqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.question}
                    value={`${group.id}-${index}`}
                    className="border rounded-lg px-5 bg-card"
                  >
                    <AccordionTrigger className="text-left hover:no-underline">
                      <span className="font-semibold">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent forceMount className="text-base text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
};

export default FaqPage;
