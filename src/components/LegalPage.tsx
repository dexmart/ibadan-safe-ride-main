import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Seo from "@/components/Seo";
import { formatDate } from "@/lib/formatDate";
import { breadcrumbSchema, businessSchema, graph } from "@/seo/schema";

export const LegalSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="space-y-4">
    <h2 className="pt-6 text-2xl sm:text-3xl font-black text-foreground">{title}</h2>
    {children}
  </section>
);

export const LegalLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    className="font-medium underline underline-offset-2 hover:text-foreground/70 break-words"
    {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
  >
    {children}
  </a>
);

type Props = {
  heading: string;
  intro: string;
  title: string;
  description: string;
  path: string;
  updated: string;
  children: ReactNode;
};

// The shared layout of the privacy and terms pages.
const LegalPage = ({ heading, intro, title, description, path, updated, children }: Props) => (
  <main className="min-h-screen bg-background">
    <Seo
      title={title}
      description={description}
      path={path}
      jsonLd={graph(businessSchema(), breadcrumbSchema([{ name: "Home", path: "/" }, { name: heading, path }]))}
    />
    <Navbar />

    <header className="bg-ink text-primary-foreground pt-28 sm:pt-36 pb-14 sm:pb-16">
      <div className="container mx-auto px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-primary-foreground/70">
          <ol className="flex items-center gap-1">
            <li><Link to="/" className="hover:text-accent">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
            <li aria-current="page" className="text-primary-foreground">{heading}</li>
          </ol>
        </nav>
        <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black leading-[1.0] mb-4">{heading}</h1>
        <p className="text-lg text-primary-foreground/85 max-w-2xl">{intro}</p>
        <p className="mt-4 text-sm text-primary-foreground/60">
          Last changed: <time dateTime={updated}>{formatDate(updated)}</time>
        </p>
      </div>
    </header>

    <article className="container mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-foreground/90">{children}</div>
    </article>

    <Footer />
    <FloatingWhatsApp />
  </main>
);

export default LegalPage;
