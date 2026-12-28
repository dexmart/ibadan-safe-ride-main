import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import airport from "@/assets/fleet/camry-gold.webp";
import lagosIbadan from "@/assets/fleet/prado-side.webp";
import corporate from "@/assets/fleet/camry-black.webp";
import wedding from "@/assets/fleet/prado-front.webp";
import chauffeur from "@/assets/fleet/prado-detail.webp";
import interstate from "@/assets/fleet/hummer-bus.webp";

const services = [
  { image: airport, title: "Airport transfers", text: "Meet-and-greet at Lagos MMIA, Ibadan, Ilorin, Akure and Abuja airports. We track your flight.", to: "/lagos-airport-transfer" },
  { image: lagosIbadan, title: "Lagos to Ibadan", text: "Door-to-door, private and on your schedule.", to: "/lagos-to-ibadan-car-hire" },
  { image: corporate, title: "Corporate travel", text: "Executive cars and drivers for meetings and guests.", to: "/corporate-car-hire" },
  { image: wedding, title: "Weddings & events", text: "Clean cars with smart drivers for the big day.", to: "/wedding-car-hire" },
  { image: chauffeur, title: "Chauffeur by the day", text: "A car and driver for as long as you need.", to: "/chauffeur-service" },
  { image: interstate, title: "Interstate trips", text: "Long-distance rides from Lagos and Ibadan.", to: "/interstate-car-hire-nigeria" },
];

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-secondary">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.02] max-w-2xl">
            Where are you going?
          </h2>
          <div className="max-w-md">
            <p className="text-lg text-muted-foreground mb-3">
              Every trip comes with a professional driver and a clear quote up front.
            </p>
            <Link to="/services" className="font-semibold underline underline-offset-4">
              All services and cities
            </Link>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="group rounded-[1.5rem] bg-card ring-1 ring-border overflow-hidden flex flex-col hover:ring-ink transition-shadow"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={s.image}
                  alt={`${s.title} with Safety Plus Car Hire`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{s.title}</h3>
                  <p className="text-muted-foreground">{s.text}</p>
                </div>
                <span className="shrink-0 w-11 h-11 rounded-full bg-accent text-ink flex items-center justify-center transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
