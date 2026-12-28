import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Sections live on the home page; from any other page, go home first.
  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    if (!document.getElementById(id)) {
      navigate(id === "booking" ? "/contact" : `/#${id}`);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSectionClick = (event: React.MouseEvent, id: string) => {
    event.preventDefault();
    scrollToSection(id);
  };

  // Links with an href open their own page; the others scroll to a home section.
  const handleNavClick = (event: React.MouseEvent, link: { id: string; href?: string }) => {
    if (!link.href) return handleSectionClick(event, link.id);
    event.preventDefault();
    setIsMobileMenuOpen(false);
    navigate(link.href);
  };

  const navLinks: { label: string; id: string; href?: string }[] = [
    { label: "Services", id: "services", href: "/services" },
    { label: "Our Fleet", id: "fleet", href: "/fleet" },
    { label: "Pricing", id: "pricing", href: "/car-rental-prices" },
    { label: "Areas", id: "areas", href: "/areas-we-serve" },
    { label: "About", id: "about", href: "/about" },
    { label: "Blog", id: "blog", href: "/blog" },
    { label: "FAQ", id: "faq", href: "/faq" },
    { label: "Contact", id: "contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled ? "bg-ink/95 backdrop-blur-md shadow-lg" : "bg-ink"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link
            to="/"
            onClick={(event) => handleSectionClick(event, "hero")}
            className="flex items-center gap-3 group"
            aria-label="Safety Plus Car Hire home"
          >
            <img 
              src={logo} 
              alt="Safety Plus Car Hire logo" 
              width={192}
              height={192}
              className="h-36 sm:h-44 w-auto -my-10 brightness-0 invert"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href ?? `/#${link.id}`}
                onClick={(event) => handleNavClick(event, link)}
                className="whitespace-nowrap text-sm text-primary-foreground/75 hover:text-accent transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+2348165884235"
              className="hidden xl:flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-primary-foreground"
            >
              <Phone className="w-4 h-4" />
              0816 588 4235
            </a>
            <Button
              variant="hero"
              size="sm"
              className="px-5"
              onClick={() => scrollToSection("booking")}
            >
              Book a ride
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-primary-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-primary-foreground/15">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href ?? `/#${link.id}`}
                  onClick={(event) => handleNavClick(event, link)}
                  className="text-primary-foreground/85 hover:text-accent font-medium text-left py-2"
                >
                  {link.label}
                </a>
              ))}
              <Button
                variant="hero"
                onClick={() => scrollToSection("booking")}
                className="w-full"
              >
                Book a ride
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
