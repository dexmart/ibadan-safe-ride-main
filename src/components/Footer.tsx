import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { CITY_PAGES, SERVICE_PAGES } from "@/seo/pages";
import { GOOGLE_REVIEWS, OFFICES, SITE, officeAddress } from "@/seo/site";

const Footer = () => {
  return (
    <footer className="bg-ink text-primary-foreground pt-16 pb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={logo} 
                alt="Safety Plus Car Hire logo" 
                loading="lazy"
                className="h-32 w-auto -my-6 -ml-4 brightness-0 invert"
              />
            </div>
            <p className="text-primary-foreground/65 text-sm">
              Car hire with a professional driver, chauffeur service and airport transfers in Lagos, Ibadan, Abeokuta, Osogbo, Ilorin, Akure, Ekiti, Abuja and across Nigeria.
            </p>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-base font-bold mb-4">Contact Us</h2>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+2348165884235"
                className="flex items-center gap-2 text-primary-foreground/65 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                +234 816 588 4235
              </a>
              <a
                href={`tel:${SITE.phone2}`}
                className="flex items-center gap-2 text-primary-foreground/65 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                {SITE.phone2Display}
              </a>
              <a
                href="mailto:Safetyplusventure@gmail.com"
                className="flex items-center gap-2 whitespace-nowrap text-primary-foreground/65 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                Safetyplusventure@gmail.com
              </a>
              <address className="flex items-start gap-2 not-italic text-primary-foreground/65">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Head office: {officeAddress(OFFICES[0])}</span>
              </address>
              <Link to="/contact#offices" className="block pl-6 text-primary-foreground/65 underline underline-offset-2 hover:text-accent">
                All our offices
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-display text-base font-bold mb-4">Quick Links</h2>
            <div className="space-y-2 text-sm">
              {[
                ["Services", "/services"],
                ["Our Fleet", "/fleet"],
                ["Pricing", "/car-rental-prices"],
                ["About Us", "/about"],
                ["Contact Us", "/contact"],
                ["FAQ", "/faq"],
                ["Blog & Travel Guides", "/blog"],
              ].map(([label, to]) => (
                <Link key={to} to={to} className="block text-primary-foreground/65 hover:text-accent transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Cities */}
          <div>
            <h2 className="font-display text-base font-bold mb-4">Cities We Serve</h2>
            <div className="space-y-2 text-sm">
              {CITY_PAGES.map((page) => (
                <Link
                  key={page.path}
                  to={page.path}
                  className="block text-primary-foreground/65 hover:text-accent transition-colors"
                >
                  {page.navLabel}
                </Link>
              ))}
              <Link to="/areas-we-serve" className="block text-primary-foreground/65 hover:text-accent transition-colors">
                All Areas We Serve
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-display text-base font-bold mb-4">Services</h2>
            <div className="space-y-2 text-sm">
              {SERVICE_PAGES.map((page) => (
                <Link
                  key={page.path}
                  to={page.path}
                  className="block text-primary-foreground/65 hover:text-accent transition-colors"
                >
                  {page.navLabel}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h2 className="font-display text-base font-bold mb-4">Connect With Us</h2>
            <div className="space-y-3 text-sm">
              <a
                href="https://wa.me/2348165884235"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary-foreground/65 hover:text-accent transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={GOOGLE_REVIEWS.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary-foreground/65 hover:text-accent transition-colors"
              >
                <MapPin className="w-4 h-4" />
                Find Us on Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>
            &copy; {new Date().getFullYear()} Safety Plus Car Hire. RC {SITE.rcNumber}. All Rights Reserved. |{" "}
            <Link to="/privacy" className="text-primary-foreground underline underline-offset-2 hover:text-accent">Privacy Policy</Link>{" "}
            |{" "}
            <Link to="/terms" className="text-primary-foreground underline underline-offset-2 hover:text-accent">Terms of Service</Link>{" "}
            | Built by{" "}
            <a
              href="https://rellatech.io/?utm_source=safetypluscarhire&utm_medium=referral&utm_campaign=client_footer" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-2"
            >
              Rellatech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
