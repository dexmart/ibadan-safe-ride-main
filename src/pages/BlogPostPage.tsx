import { Link } from "react-router-dom";
import { ChevronRight, Clock, MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import RichText from "@/components/RichText";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SITE } from "@/seo/site";
import { BLOG_POSTS, type BlogPost } from "@/seo/blog";
import { findLandingPage, type LandingPage } from "@/seo/pages";
import { PAGE_IMAGES } from "@/lib/pageImages";
import { blogPostingSchema, breadcrumbSchema, businessSchema, faqSchema, graph } from "@/seo/schema";
import { formatDate } from "@/lib/formatDate";

const BlogPostPage = ({ post }: { post: BlogPost }) => {
  const related = post.related
    .map(findLandingPage)
    .filter((item): item is LandingPage => Boolean(item));
  const morePosts = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);
  const path = `/blog/${post.slug}`;

  return (
    <main className="min-h-screen">
      <Seo
        title={post.title}
        description={post.description}
        path={path}
        jsonLd={graph(
          businessSchema(),
          blogPostingSchema(post),
          faqSchema(post.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.h1, path },
          ]),
        )}
      />
      <Navbar />

      <article>
        <header className="pt-16 sm:pt-20 bg-background">
         <div className="bg-ink text-primary-foreground mx-2 sm:mx-4 rounded-[2rem] pt-10 pb-12">
          <div className="container mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 items-center">
           <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-primary-foreground/60">
              <ol className="flex flex-wrap items-center gap-1">
                <li><Link to="/" className="hover:underline">Home</Link></li>
                <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
                <li><Link to="/blog" className="hover:underline">Blog</Link></li>
              </ol>
            </nav>
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black leading-[1.0] mb-6">{post.h1}</h1>
            <p className="flex flex-wrap items-center gap-2 text-sm text-primary-foreground/60">
              <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
              <span aria-hidden="true">·</span>
              <Clock className="w-4 h-4" />
              {post.readingMinutes} min read
              <span aria-hidden="true">·</span>
              {SITE.name}
            </p>
           </div>
           <img
            src={PAGE_IMAGES[post.image]}
            alt={post.imageAlt}
            width={1200}
            height={900}
            className="lg:col-span-5 rounded-[1.5rem] w-full h-auto aspect-[4/3] object-cover"
           />
          </div>
         </div>
        </header>

        <div className="container mx-auto px-5 sm:px-8 py-14 grid lg:grid-cols-12 gap-12 items-start">
         <div className="lg:col-span-8">
          <div className="space-y-5 text-lg leading-relaxed text-foreground/90">
            {post.body.map((block, index) => {
              if (block.type === "h2") {
                return (
                  <h2 key={index} className="text-2xl sm:text-3xl font-black text-foreground pt-6">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul key={index} className="list-disc pl-6 space-y-2">
                    {block.items.map((item) => (
                      <li key={item}><RichText text={item} /></li>
                    ))}
                  </ul>
                );
              }
              return <p key={index}><RichText text={block.text} /></p>;
            })}
          </div>

          <section className="mt-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">Frequently asked questions</h2>
            <Accordion type="single" collapsible className="space-y-3">
              {post.faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`} className="border rounded-lg px-5 bg-card">
                  <AccordionTrigger className="text-left hover:no-underline">
                    <span className="font-semibold">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent forceMount className="text-base text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

         </div>
          <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-[1.5rem] bg-ink text-primary-foreground p-8">
            <h2 className="text-3xl font-black mb-3">Need a car with a driver?</h2>
            <p className="text-primary-foreground/90 mb-6">
              We serve Lagos, Ibadan, Abeokuta, Osogbo, Ilorin, Akure and Ekiti, 24/7.
            </p>
            <div className="flex flex-col gap-3">
              <Button asChild variant="hero" size="lg">
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" />
                  Book on WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full bg-transparent text-primary-foreground border-primary-foreground/40 hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <a href={`tel:${SITE.phone}`}>
                  <Phone className="w-5 h-5" />
                  Call {SITE.phoneDisplay}
                </a>
              </Button>
            </div>
          </aside>
        </div>
      </article>

      <section className="py-14 bg-muted/40">
        <div className="container mx-auto px-5 sm:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Related services</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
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

          <h2 className="text-2xl font-bold text-foreground mb-6">More guides</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {morePosts.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="block p-5 rounded-xl bg-card border border-border hover:border-accent hover:shadow-md transition-all"
              >
                <span className="font-semibold text-foreground">{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
};

export default BlogPostPage;
