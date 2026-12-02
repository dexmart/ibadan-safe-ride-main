import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import airport from "@/assets/fleet-corolla.png";
import lagosIbadan from "@/assets/fleet-prado-side.png";
import corporate from "@/assets/fleet-prado-blue.png";
import wedding from "@/assets/fleet-prado-black-back.png";
import chauffeur from "@/assets/fleet-camry.png";
import interstate from "@/assets/fleet-bus.png";

const services = [
  { image: airport, title: "Airport transfers", text: "Meet-and-greet at Lagos MMIA, Ibadan, Ilorin and Akure airports. We track your flight.", to: "/lagos-airport-transfer", big: true },
  { image: lagosIbadan, title: "Lagos to Ibadan", text: "Door-to-door, private and on your schedule.", to: "/lagos-to-ibadan-car-hire", big: true },
  { image: corporate, title: "Corporate travel", text: "Executive cars and drivers for meetings and guests.", to: "/corporate-car-hire" },
  { image: wedding, title: "Weddings & events", text: "Clean, matching cars for the big day.", to: "/wedding-car-hire" },
  { image: chauffeur, title: "Chauffeur by the day", text: "A car and driver for as long as you need.", to: "/chauffeur-service" },
  { image: interstate, title: "Interstate trips", text: "Long-distance rides from Lagos and Ibadan.", to: "/interstate-car-hire-nigeria" },
];

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-secondary">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.02] max-w-2xl">
            Where are you going?
          </h2>
          <p className="text-lg text-muted-foreground max-w-md">
            Every trip comes with a professional driver, fuel planning and a clear quote up front.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {services.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className={`group relative overflow-hidden rounded-2xl bg-ink text-primary-foreground ${
                s.big ? "lg:col-span-2 h-80 lg:h-[26rem]" : "h-80"
              }`}
            >
              <img
                src={s.image}
                alt={`${s.title} with Safety Plus Car Hire`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold mb-1">{s.title}</h3>
                  <p className="text-primary-foreground/75 max-w-sm">{s.text}</p>
                </div>
                <span className="shrink-0 w-11 h-11 rounded-full bg-accent text-accent-foreground flex items-center justify-center transition-transform group-hover:rotate-45">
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
