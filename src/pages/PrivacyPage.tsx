import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Seo from "@/components/Seo";
import { formatDate } from "@/lib/formatDate";
import {
  NDPC, PRIVACY_DESCRIPTION, PRIVACY_PATH, PRIVACY_RIGHTS, PRIVACY_SHARING, PRIVACY_TITLE, PRIVACY_UPDATED, PRIVACY_USES,
} from "@/seo/privacy";
import { breadcrumbSchema, businessSchema, graph } from "@/seo/schema";
import { SITE } from "@/seo/site";

const linkStyle = "font-medium underline underline-offset-2 hover:text-foreground/70 break-words";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="space-y-4">
    <h2 className="pt-6 text-2xl sm:text-3xl font-black text-foreground">{title}</h2>
    {children}
  </section>
);

const PrivacyPage = () => (
  <main className="min-h-screen bg-background">
    <Seo
      title={PRIVACY_TITLE}
      description={PRIVACY_DESCRIPTION}
      path={PRIVACY_PATH}
      jsonLd={graph(
        businessSchema(),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: PRIVACY_PATH },
        ]),
      )}
    />
    <Navbar />

    <header className="bg-ink text-primary-foreground pt-28 sm:pt-36 pb-14 sm:pb-16">
      <div className="container mx-auto px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-primary-foreground/70">
          <ol className="flex items-center gap-1">
            <li><Link to="/" className="hover:text-accent">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
            <li aria-current="page" className="text-primary-foreground">Privacy Policy</li>
          </ol>
        </nav>
        <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black leading-[1.0] mb-4">Privacy Policy</h1>
        <p className="text-lg text-primary-foreground/85 max-w-2xl">
          We use your details to plan your trip and to record your payment. We do not sell them.
        </p>
        <p className="mt-4 text-sm text-primary-foreground/60">
          Last changed: <time dateTime={PRIVACY_UPDATED}>{formatDate(PRIVACY_UPDATED)}</time>
        </p>
      </div>
    </header>

    <article className="container mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-foreground/90">
        <Section title="Who we are">
          <p>
            {SITE.name} is a car hire business in {SITE.locality}, {SITE.region}, Nigeria. We decide how your personal data
            is used, so the law calls us the “data controller”. Personal data is information about you, such as your name.
          </p>
          <p>
            For a question about your data, call or WhatsApp{" "}
            <a className={linkStyle} href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>, or write to{" "}
            <a className={linkStyle} href={`mailto:${SITE.email}?subject=My%20personal%20data`}>{SITE.email}</a>.
          </p>
        </Section>

        <Section title="What we collect, and why">
          <div className="space-y-5">
            {PRIVACY_USES.map((use) => (
              <div key={use.title} className="rounded-2xl bg-card p-5 sm:p-7 ring-1 ring-border">
                <h3 className="mb-4 text-xl font-bold text-foreground">{use.title}</h3>
                <dl className="grid gap-x-6 gap-y-3 text-base sm:grid-cols-[9rem_1fr]">
                  {[
                    ["What", use.data],
                    ["Why", use.why],
                    ["Legal reason", use.basis],
                    ["How long", use.time],
                  ].map(([label, text]) => (
                    <div key={label} className="contents">
                      <dt className="font-semibold text-foreground">{label}</dt>
                      <dd className="-mt-2 sm:mt-0">{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p>
            The booking form on this website opens WhatsApp with your details. This website does not save what you type in the
            form. We get your details only when you send the message.
          </p>
          <p>
            If you book for another person, tell that person that you gave us their details. A parent or guardian must book for
            a person under 18.
          </p>
          <p>
            <strong>Do not send us card numbers, passwords, PINs or your BVN.</strong> We never need them.
          </p>
        </Section>

        <Section title="Cookies">
          <p>
            We do not use advertising cookies, tracking cookies or visitor analytics on this website. A cookie is a small file
            that a website saves on your device. We use one necessary cookie, only to log our own staff in to our private
            records page.
          </p>
        </Section>

        <Section title="Who gets your data">
          <p>We share only what each one needs:</p>
          <ul className="list-disc space-y-2 pl-6">
            {PRIVACY_SHARING.map(([name, text]) => (
              <li key={name}><strong>{name}</strong> {text}</li>
            ))}
          </ul>
          <p>
            Some of these companies keep data on computers outside Nigeria, for example in the United States. We use them
            because we need them to answer you, complete your trip and record your payment.
          </p>
        </Section>

        <Section title="How we keep your data safe">
          <p>
            Our invoice and receipt records are in a private database behind a password. The connection to it is encrypted, so
            other people cannot read it on the way. No system is completely safe.
          </p>
          <p>
            If a data breach puts you at high risk, we will tell you immediately. We will also tell the{" "}
            {NDPC.name} within 72 hours when the law requires it.
          </p>
          <p>When we delete an invoice or a receipt, our older database copies of it go away within 30 days.</p>
        </Section>

        <Section title="Your rights">
          <p>Under the Nigeria Data Protection Act 2023, you can:</p>
          <ul className="list-disc space-y-2 pl-6">
            {PRIVACY_RIGHTS.map((right) => <li key={right}>{right}</li>)}
          </ul>
          <p>
            Send your request by WhatsApp or email. We will answer without delay, and within 30 days. We can ask you to prove
            who you are first. Sometimes the law tells us to keep a record, such as a receipt. Then we will tell you why.
          </p>
          <p>A person makes the decisions about your booking. We do not use a computer to decide for us.</p>
        </Section>

        <Section title="How to complain">
          <p>Please tell us first, so we can correct the problem quickly. You can also complain to the regulator at any time:</p>
          <p>
            <strong>{NDPC.name}</strong><br />
            Website: <a className={linkStyle} href={NDPC.url} target="_blank" rel="noopener noreferrer">ndpc.gov.ng</a><br />
            Email: <a className={linkStyle} href={`mailto:${NDPC.email}`}>{NDPC.email}</a><br />
            Phone: <a className={linkStyle} href={`tel:${NDPC.phone}`}>{NDPC.phoneDisplay}</a>
          </p>
        </Section>

        <Section title="Changes to this page">
          <p>We will change this page when we use your data in a new way. The date at the top shows the last change.</p>
        </Section>
      </div>
    </article>

    <Footer />
    <FloatingWhatsApp />
  </main>
);

export default PrivacyPage;
