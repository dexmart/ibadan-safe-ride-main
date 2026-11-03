import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Clock, Car, Shield, Plane, MapPin } from "lucide-react";
import { CITY_PAGES } from "@/seo/pages";
import heroImage from "@/assets/fleet-prado-black.png";

const Hero = () => {
  const scrollToBooking = () => {
    const bookingSection = document.getElementById("booking");
    bookingSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-16 sm:pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Black Toyota Prado from Safety Plus Car Hire, Ibadan"
          width={1600}
          height={900}
          {...{ fetchpriority: "high" }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            Car Hire in Lagos, Ibadan &amp; South-West Nigeria
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Your safe ride, anytime. Affordable, reliable car hire with professional drivers in Lagos, Ibadan, Abeokuta, Osogbo, Ilorin, Akure and Ekiti. Airport transfers, intercity trips and travel across Nigeria, 24/7.
          </p>
          
          <Button
            variant="hero"
            size="lg"
            onClick={scrollToBooking}
            className="mb-6"
          >
            Book a Ride Now
          </Button>

          {/* Cities served */}
          <ul className="flex flex-wrap gap-2 mb-10" aria-label="Cities we serve">
            {CITY_PAGES.map((city) => (
              <li key={city.path}>
                <Link
                  to={city.path}
                  className="inline-flex items-center gap-1 rounded-full bg-primary-foreground/10 px-3 py-1 text-sm text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  {city.navLabel.replace("Car Hire in ", "")}
                </Link>
              </li>
            ))}
          </ul>

          {/* Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="flex flex-col items-center text-center p-4 bg-primary-foreground/10 backdrop-blur-sm rounded-lg">
              <Clock className="w-8 h-8 text-accent mb-2" />
              <span className="text-sm font-medium text-primary-foreground">24/7 Service</span>
            </div>
            <div className="flex flex-col items-center text-center p-4 bg-primary-foreground/10 backdrop-blur-sm rounded-lg">
              <Car className="w-8 h-8 text-accent mb-2" />
              <span className="text-sm font-medium text-primary-foreground">Clean Vehicles</span>
            </div>
            <div className="flex flex-col items-center text-center p-4 bg-primary-foreground/10 backdrop-blur-sm rounded-lg">
              <Shield className="w-8 h-8 text-accent mb-2" />
              <span className="text-sm font-medium text-primary-foreground">Professional Drivers</span>
            </div>
            <div className="flex flex-col items-center text-center p-4 bg-primary-foreground/10 backdrop-blur-sm rounded-lg">
              <Plane className="w-8 h-8 text-accent mb-2" />
              <span className="text-sm font-medium text-primary-foreground">Airport Transfers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
