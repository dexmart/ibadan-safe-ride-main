import { Link } from "react-router-dom";
import { ChevronRight, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import ParallaxBg from "@/components/ParallaxBg";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Seo from "@/components/Seo";
import { Card, CardContent } from "@/components/ui/card";
import { BLOG_POSTS } from "@/seo/blog";
import { PAGE_IMAGES } from "@/lib/pageImages";
import { formatDate } from "@/lib/formatDate";
import { blogSchema, breadcrumbSchema, businessSchema, graph } from "@/seo/schema";

const BlogIndex = () => {
  return (
    <main className="min-h-screen">
      <Seo
        title="Car Hire Blog & Travel Guides | Safety Plus Car Hire"
        description="Car hire tips and travel guides for Lagos, Ibadan and the South-West: airport transfers, intercity trips, prices, weddings and business travel."
        path="/blog"
        jsonLd={graph(
          businessSchema(),
          blogSchema(BLOG_POSTS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        )}
      />
      <Navbar />

      <section className="relative overflow-hidden bg-ink text-primary-foreground pt-28 sm:pt-36 pb-20 sm:pb-28 min-h-[78vh] lg:min-h-[88vh] flex flex-col justify-center">
        <ParallaxBg src={PAGE_IMAGES["camry"]} priority />
        <div className="relative container mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-primary-foreground/70">
            <ol className="flex items-center gap-1">
              <li><Link to="/" className="hover:text-accent">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
              <li aria-current="page" className="text-primary-foreground">Blog</li>
            </ol>
          </nav>
          <h1 className="text-4xl sm:text-5xl xl:text-7xl font-black leading-[0.98] mb-4">
            Car Hire Tips and Travel Guides
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-3xl">
            Practical guides for travelling in Lagos, Ibadan, Abeokuta, Osogbo, Ilorin, Akure, Ekiti, Abuja
            and across Nigeria.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-x-12 gap-y-4 mb-12 text-lg text-muted-foreground leading-relaxed">
            <p>
              These guides answer the questions we hear most from customers booking car rental with a driver in
              Lagos and Ibadan: how long the Lagos to Ibadan drive takes, what car hire costs and why prices
              change, how to get from Lagos airport (MMIA) to Ibadan or Abeokuta, and what to check before you
              book a car for a wedding or a business trip.
            </p>
            <p>
              Each guide is written by the Safety Plus team from trips we drive every week across Lagos, Oyo,
              Ogun, Osun, Kwara, Ondo and Ekiti States. If you have a trip coming up, send your route and dates
              on WhatsApp or call +234 816 588 4235 and we will give you a clear price before you book.
            </p>
            <p className="lg:col-span-2">
              New to car rental with a driver in Nigeria? Start with the Lagos to Ibadan guide for travel times and
              costs, then read the price guide to see how the vehicle and the number of days change a quote. For
              flights into Lagos, the airport guide explains how a pre-booked pickup works and what to expect at
              arrivals.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="group">
                <Card className="h-full overflow-hidden hover:shadow-lg hover:border-accent transition-all">
                  <div className="aspect-[16/9] overflow-hidden bg-muted">
                    <img
                      src={PAGE_IMAGES[post.image]}
                      alt={post.imageAlt}
                      loading="lazy"
                      width={640}
                      height={360}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="pt-5">
                    <p className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
                      <span aria-hidden="true">·</span>
                      <Clock className="w-3.5 h-3.5" />
                      {post.readingMinutes} min read
                    </p>
                    <h2 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors mb-2">
                      {post.title}
                    </h2>
                    <p className="text-sm text-muted-foreground">{post.description}</p>
                  </CardContent>
                </Card>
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

export default BlogIndex;
