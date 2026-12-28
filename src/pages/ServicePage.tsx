import { Link } from "react-router-dom";
import { CheckCircle2, MapPin, MessageCircle, Phone, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Fleet from "@/components/Fleet";
import BookingForm from "@/components/BookingForm";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Seo from "@/components/Seo";
import ParallaxBg from "@/components/ParallaxBg";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { OFFICES, SITE, officeAddress } from "@/seo/site";
import { findLandingPage, type LandingPage } from "@/seo/pages";
import { breadcrumbSchema, businessSchema, faqSchema, graph, serviceSchema } from "@/seo/schema";
import { PAGE_IMAGES } from "@/lib/pageImages";
import { BLOG_POSTS } from "@/seo/blog";

const ServicePage = ({ page }: { page: LandingPage }) => {
  const whatsappUrl = `${SITE.whatsapp}?text=${encodeURIComponent(
    `Hi Safety Plus, I'd like to book: ${page.navLabel}`,
  )}`;
  const office = OFFICES.find((item) => item.path === page.path);
  const related = page.related
    .map(findLandingPage)
    .filter((item): item is LandingPage => Boolean(item));
  const guides = BLOG_POSTS.filter((post) => post.related.includes(page.path)).slice(0, 3);

  return (
    <main className="min-h-screen">
      <Seo
        title={page.title}
        description={page.description}
        path={page.path}
        jsonLd={graph(
          businessSchema(),
          serviceSchema({
            name: page.h1,
            serviceType: page.serviceType,
            description: page.description,
            path: page.path,
            areaServed: page.areaServed,
          }),
          faqSchema(page.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: page.navLabel, path: page.path },
          ]),
        )}
      />
      <Navbar />

      <section className="relative pt-16 sm:pt-20 bg-ink overflow-hidden">
       <ParallaxBg src={PAGE_IMAGES[page.image]} priority />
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
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 rounded-full bg-accent text-ink px-3.5 py-1.5 text-sm font-medium mb-6">
                <MapPin className="w-4 h-4" />
                {page.eyebrow}
              </p>
              <h1 className="text-4xl sm:text-5xl xl:text-7xl font-black leading-[0.98] mb-6">
                {page.h1}
              </h1>
              <p className="text-lg sm:text-xl text-primary-foreground/70 leading-relaxed mb-8 max-w-2xl">
                {page.intro[0]}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild variant="hero" size="lg">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-5 h-5" />
                    Book on WhatsApp
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full bg-transparent text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10 hover:text-primary-foreground">
                  <a href={`tel:${SITE.phone}`}>
                    <Phone className="w-5 h-5" />
                    Call {SITE.phoneDisplay}
                  </a>
                </Button>
              </div>
            </div>

          </div>
        </div>
       </div>
      </section>

      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-x-12 mb-12">
            {page.intro.slice(1).map((paragraph) => (
              <p key={paragraph} className="text-lg text-muted-foreground leading-relaxed mb-6">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {page.highlights.map((item) => (
              <Card key={item.title} className="border-border rounded-[1.5rem] shadow-none">
                <CardContent className="pt-6">
                  <CheckCircle2 className="w-7 h-7 text-ink fill-accent mb-3" />
                  <h2 className="font-semibold text-lg text-foreground mb-2">{item.title}</h2>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-secondary">
        <div className="container mx-auto px-5 sm:px-8">
          <h2 className="text-3xl sm:text-4xl font-black mb-8">{page.areasHeading}</h2>
          {office && (
            <p className="flex items-start gap-2 text-lg mb-8">
              <MapPin className="w-5 h-5 mt-1 shrink-0" />
              <span><strong>Our {office.city} office:</strong> {officeAddress(office)}</span>
            </p>
          )}
          <ul className="flex flex-wrap gap-2">
            {page.areas.map((area) => (
              <li
                key={area}
                className="px-4 py-2 rounded-full bg-card border border-border text-sm text-foreground"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Fleet />

      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10">
          <h2 className="lg:col-span-4 text-4xl sm:text-5xl font-black leading-[1.02]">
            Questions, answered
          </h2>
          <Accordion type="single" collapsible className="lg:col-span-8 border-t border-border">
            {page.faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`} className="border-b border-border">
                <AccordionTrigger className="text-left hover:no-underline py-6 font-display text-lg sm:text-xl font-bold">
                  <span>{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent forceMount className="text-muted-foreground text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-muted/40">
        <div className="container mx-auto px-5 sm:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">Related services</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="block p-5 rounded-xl bg-card border border-border hover:border-accent hover:shadow-md transition-all"
              >
                <span className="font-semibold text-foreground">{item.navLabel}</span>
                <span className="block text-sm text-muted-foreground mt-1">{item.eyebrow}</span>
              </Link>
            ))}
          </div>
          {guides.length > 0 && (
            <>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-12 mb-6">Travel guides</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {guides.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/blog/${post.slug}`}
                    className="block p-5 rounded-xl bg-card border border-border hover:border-accent hover:shadow-md transition-all"
                  >
                    <span className="font-semibold text-foreground">{post.title}</span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <BookingForm />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
};

export default ServicePage;
