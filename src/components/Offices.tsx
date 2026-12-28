import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { OFFICES, SITE } from "@/seo/site";

const Offices = () => (
  <section id="offices" className="py-20 lg:py-24 bg-background">
    <div className="container mx-auto px-5 sm:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <h2 className="text-4xl sm:text-5xl font-black leading-[1.02]">Our offices</h2>
        <p className="text-muted-foreground max-w-md">
          Call{" "}
          <a href={`tel:${SITE.phone}`} className="font-semibold text-foreground underline underline-offset-4">{SITE.phoneDisplay}</a>{" "}
          before you visit, so someone is ready to help you.
        </p>
      </div>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {OFFICES.map((office, i) => (
          <li key={office.city} className="rounded-2xl bg-card ring-1 ring-border p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 shrink-0 rounded-full bg-ink text-accent flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </span>
              <h3 className="text-xl font-bold">
                {office.city}
                {i === 0 && <span className="ml-2 align-middle rounded-full bg-accent text-ink px-2.5 py-1 text-xs">Head office</span>}
              </h3>
            </div>
            <address className="not-italic text-muted-foreground">
              {office.street}, {office.city}, {office.region}
            </address>
            <Link to={office.path} className="mt-4 inline-block font-semibold underline underline-offset-4">
              Car hire in {office.city}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Offices;
