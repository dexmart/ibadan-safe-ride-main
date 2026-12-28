import { Phone, Mail, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { OFFICES, SITE } from "@/seo/site";

const channels = [
  { icon: Phone, label: "Call us, 24/7", value: "+234 816 588 4235", href: "tel:+2348165884235" },
  { icon: Phone, label: "Second phone number", value: SITE.phone2Display, href: `tel:${SITE.phone2}` },
  { icon: MessageCircle, label: "WhatsApp", value: "Message us now", href: "https://wa.me/2348165884235", external: true },
  { icon: Mail, label: "Email", value: "Safetyplusventure@gmail.com", href: "mailto:Safetyplusventure@gmail.com" },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 lg:py-24 bg-secondary">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <h2 className="text-4xl sm:text-5xl font-black leading-[1.02]">Talk to us</h2>
          <p className="text-muted-foreground max-w-md">
            Serving Lagos, Ibadan, Abeokuta, Osogbo, Ilorin, Akure, Ekiti, Abuja and trips across Nigeria, 24 hours a day.{" "}
            <Link to="/contact#offices" className="font-semibold text-foreground underline underline-offset-4">
              See our {OFFICES.length} offices
            </Link>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-4 rounded-2xl bg-card ring-1 ring-border p-6 hover:ring-foreground transition-shadow"
            >
              <span className="w-12 h-12 shrink-0 rounded-full bg-ink text-accent flex items-center justify-center">
                <c.icon className="w-5 h-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">{c.label}</span>
                <span className="block font-semibold break-all">{c.value}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
