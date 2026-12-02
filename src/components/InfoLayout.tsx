import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Seo from "@/components/Seo";
import ParallaxBg from "@/components/ParallaxBg";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SITE } from "@/seo/site";
import type { InfoPage } from "@/seo/infoPages";
import { breadcrumbSchema, businessSchema, faqSchema, graph } from "@/seo/schema";

// Shared shell for the top-level pages: parallax photo hero, page body,
// FAQ block (also emitted as FAQPage schema), footer.
const InfoLayout = ({
  page,
  image,
  schema = [],
  children,
  after,
}: {
  page: InfoPage;
  image: string;
  schema?: object[];
  children: ReactNode;
  after?: ReactNode;
}) => (
  <main className="min-h-screen">
    <Seo
      title={page.title}
      description={page.description}
      path={page.path}
      jsonLd={graph(
        businessSchema(),
        ...schema,
        faqSchema(page.faqs),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: page.navLabel, path: page.path },
        ]),
      )}
    />
    <Navbar />

    <section className="relative pt-16 sm:pt-20 bg-ink overflow-hidden">
      <ParallaxBg src={image} priority />
      <div className="relative text-primary-foreground pt-10 pb-20 sm:pb-28 min-h-[78vh] lg:min-h-[88vh] flex flex-col justify-center">
        <div className="container mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-primary-foreground/60">
            <ol className="flex items-center gap-1">
              <li>
                <Link to="/" className="hover:underline">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
              <li aria-current="page" className="text-primary-foreground font-medium">{page.navLabel}</li>
            </ol>
          </nav>
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl xl:text-7xl font-black leading-[0.98] mb-6">{page.h1}</h1>
            <p className="text-lg sm:text-xl text-primary-foreground/80 leading-relaxed mb-8 max-w-2xl">{page.intro}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild variant="hero" size="lg">
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" />
                  Book on WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full bg-transparent text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <a href={`tel:${SITE.phone}`}>
                  <Phone className="w-5 h-5" />
                  Call {SITE.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>

    {children}

    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
        <h2 className="lg:col-span-4 text-4xl sm:text-5xl font-black leading-[1.02]">Questions, answered</h2>
        <Accordion type="single" collapsible className="lg:col-span-8 border-t border-border">
          {page.faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`} className="border-b border-border">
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

    {after}
    <Footer />
    <FloatingWhatsApp />
  </main>
);

export default InfoLayout;
