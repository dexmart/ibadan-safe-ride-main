import { Link } from "react-router-dom";
import LegalPage, { LegalLink, LegalSection } from "@/components/LegalPage";
import { OFFICES, SITE, officeAddress } from "@/seo/site";
import {
  FCCPC, RESPONSIBILITY, RESPONSIBILITY_LIMITS, TERMS, TERMS_DESCRIPTION, TERMS_PATH, TERMS_SUMMARY, TERMS_TITLE, TERMS_UPDATED,
} from "@/seo/terms";

const Points = ({ points }: { points: string[] }) => (
  <ul className="list-disc space-y-2 pl-6">
    {points.map((point) => <li key={point}>{point}</li>)}
  </ul>
);

const TermsPage = () => (
  <LegalPage
    heading="Terms of Service"
    intro="These are the rules for a booking with us. Please read them before you pay."
    title={TERMS_TITLE}
    description={TERMS_DESCRIPTION}
    path={TERMS_PATH}
    updated={TERMS_UPDATED}
  >
    <section className="rounded-2xl border-2 border-accent bg-accent/10 p-5 sm:p-7">
      <h2 className="mb-4 text-2xl font-black text-foreground">The most important rules</h2>
      <Points points={TERMS_SUMMARY} />
    </section>

    {TERMS.map(({ title, points }) => (
      <LegalSection key={title} title={title}><Points points={points} /></LegalSection>
    ))}

    <section className="rounded-2xl border-2 border-accent bg-accent/10 p-5 sm:p-7 space-y-4">
      <h2 className="text-2xl sm:text-3xl font-black text-foreground">Our responsibility</h2>
      <Points points={RESPONSIBILITY} />
      <p><strong>{RESPONSIBILITY_LIMITS}</strong></p>
    </section>

    <LegalSection title="Your personal data">
      <p>
        Our <Link to="/privacy" className="font-medium underline underline-offset-2">Privacy Policy</Link> explains how we use
        your details.
      </p>
    </LegalSection>

    <LegalSection title="Problems and complaints">
      <p>
        Tell us quickly, if possible within 7 days, so we can check the facts. Call or WhatsApp{" "}
        <LegalLink href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</LegalLink>, or write to{" "}
        <LegalLink href={`mailto:${SITE.email}`}>{SITE.email}</LegalLink>. Our head office is at {officeAddress(OFFICES[0])}. We will try to agree a fair answer within 14 days.
      </p>
      <p>If we do not agree, we ask you to try mediation with us first. In mediation, a neutral person helps both sides agree.</p>
      <p>
        You can also complain to the {FCCPC.name} at any time: <LegalLink href={FCCPC.url}>fccpc.gov.ng</LegalLink> or{" "}
        <LegalLink href={`mailto:${FCCPC.email}`}>{FCCPC.email}</LegalLink>.
      </p>
    </LegalSection>

    <LegalSection title="The law and changes to this page">
      <Points
        points={[
          "The law of Nigeria applies to these terms. The courts of Oyo State can decide a dispute, unless the law lets you use another court.",
          "Nothing on this page removes a right that the law gives you.",
          "If a court cancels one rule, the other rules stay.",
          "We can change this page. The terms on the day that you confirm your booking apply to that booking.",
        ]}
      />
    </LegalSection>
  </LegalPage>
);

export default TermsPage;
