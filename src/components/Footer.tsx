import { Phone, Mail, MapPin, MessageCircle, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { CITY_PAGES, SERVICE_PAGES } from "@/seo/pages";

const Footer = () => {
  return (
    <footer className="bg-ink text-primary-foreground pt-16 pb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-8">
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
              Your trusted partner for safe and reliable car hire, chauffeur service and airport transfers in Lagos, Ibadan, Abeokuta, Osogbo, Ilorin, Akure, Ekiti and across Nigeria.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+2348165884235"
                className="flex items-center gap-2 text-primary-foreground/65 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                +234 816 588 4235
              </a>
              <a
                href="mailto:Safetyplusventure@gmail.com"
                className="flex items-center gap-2 break-all text-primary-foreground/65 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                Safetyplusventure@gmail.com
              </a>
              <div className="flex items-center gap-2 text-primary-foreground/65">
                <MapPin className="w-4 h-4" />
                Lagos &middot; Ibadan &middot; South-West Nigeria
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <a href="/#about" className="block text-primary-foreground/65 hover:text-accent transition-colors">
                About Us
              </a>
              <a href="/#services" className="block text-primary-foreground/65 hover:text-accent transition-colors">
                Our Services
              </a>
              <a href="/#testimonials" className="block text-primary-foreground/65 hover:text-accent transition-colors">
                Testimonials
              </a>
              <Link to="/faq" className="block text-primary-foreground/65 hover:text-accent transition-colors">
                FAQ
              </Link>
              <Link to="/blog" className="block text-primary-foreground/65 hover:text-accent transition-colors">
                Blog &amp; Travel Guides
              </Link>
              <a href="/#booking" className="block text-primary-foreground/65 hover:text-accent transition-colors">
                Book Now
              </a>
            </div>
          </div>

          {/* Cities */}
          <div>
            <h4 className="font-display font-bold mb-4">Cities We Serve</h4>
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
            <h4 className="font-display font-bold mb-4">Services</h4>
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
            <h4 className="font-display font-bold mb-4">Connect With Us</h4>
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
                href="https://www.google.com/search?sca_esv=6d56a4b81d83c992&hl=en-GB&gl=ng&output=search&kgmid=/g/11mv4ly7y5&q=Safety+plus+car+hire+services&shndl=30&shem=ptotplc,shrtsdl&source=sh/x/loc/act/m1/4&kgs=df511c4ac0cb653d&utm_source=ptotplc,shrtsdl,sh/x/loc/act/m1/4"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary-foreground/65 hover:text-accent transition-colors"
              >
                <MapPin className="w-4 h-4" />
                Find Us on Google Maps
              </a>
            </div>
            <div className="mt-4 pt-4 border-t border-primary-foreground/20">
              <div className="flex items-center gap-2 text-primary-foreground/60 text-xs">
                <Shield className="w-4 h-4" />
                <span>Trusted & Verified Service</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>
            &copy; {new Date().getFullYear()} Safety Plus Car Hire. All Rights Reserved. | Built by{" "}
            <a
              href="https://rellatech.io/?utm_source=safetypluscarhire&utm_medium=referral&utm_campaign=client_footer" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-accent hover:underline"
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
