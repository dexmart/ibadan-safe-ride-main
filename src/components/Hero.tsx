import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Star } from "lucide-react";
import { CITY_PAGES } from "@/seo/pages";
import heroImage from "@/assets/fleet-prado-black.png";

const VEHICLES = ["Sedan", "SUV (Prado)", "Minibus", "Bus"];

const Hero = () => {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [vehicle, setVehicle] = useState(VEHICLES[0]);

  const getQuote = (event: React.FormEvent) => {
    event.preventDefault();
    const message = `Hi Safety Plus, I'd like a quote.\n\nPickup: ${pickup || "-"}\nDestination: ${destination || "-"}\nDate: ${date || "-"}\nVehicle: ${vehicle}`;
    window.open(`https://wa.me/2348165884235?text=${encodeURIComponent(message)}`, "_blank");
  };

  const field =
    "w-full bg-transparent text-primary-foreground placeholder:text-primary-foreground/40 text-base outline-none";

  return (
    <section id="hero" className="relative bg-ink text-primary-foreground pt-16 sm:pt-20 overflow-hidden">
      <div className="grid lg:grid-cols-[1.05fr_1fr] lg:min-h-[calc(100vh-5rem)]">
        {/* Copy */}
        <div className="flex flex-col justify-center px-5 sm:px-10 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14 pb-14 pt-4 lg:py-20 order-2 lg:order-1 relative z-10">
          <a
            href="https://www.google.com/search?hl=en-GB&gl=ng&kgmid=/g/11mv4ly7y5&q=Safety+plus+car+hire+services"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-accent mb-6 w-fit"
          >
            <span className="flex text-accent">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </span>
            131+ five-star reviews on Google
          </a>

          <h1 className="text-[2.5rem] leading-[1.02] sm:text-6xl xl:text-7xl font-extrabold mb-6">
            Car hire in Lagos, Ibadan &amp; South-West Nigeria
          </h1>
          <p className="text-lg text-primary-foreground/75 max-w-xl mb-10 leading-relaxed">
            Clean cars, vetted drivers and clear quotes, day or night. Airport pickups, Lagos to Ibadan
            trips, weddings and business travel across Abeokuta, Osogbo, Ilorin, Akure and Ekiti.
          </p>

          {/* Quick quote */}
          <form
            onSubmit={getQuote}
            className="rounded-2xl bg-primary-foreground/[0.06] ring-1 ring-primary-foreground/15 p-2 max-w-2xl"
            aria-label="Get a quote on WhatsApp"
          >
            <div className="grid sm:grid-cols-2 gap-px bg-primary-foreground/10 rounded-xl overflow-hidden">
              <label className="bg-ink px-4 py-3 block">
                <span className="block text-xs font-medium text-primary-foreground/50 mb-1">Pickup</span>
                <input className={field} placeholder="e.g. Ikeja, Lagos" value={pickup} onChange={(e) => setPickup(e.target.value)} />
              </label>
              <label className="bg-ink px-4 py-3 block">
                <span className="block text-xs font-medium text-primary-foreground/50 mb-1">Destination</span>
                <input className={field} placeholder="e.g. Bodija, Ibadan" value={destination} onChange={(e) => setDestination(e.target.value)} />
              </label>
              <label className="bg-ink px-4 py-3 block">
                <span className="block text-xs font-medium text-primary-foreground/50 mb-1">Date</span>
                <input type="date" className={`${field} [color-scheme:dark]`} value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
              <label className="bg-ink px-4 py-3 block">
                <span className="block text-xs font-medium text-primary-foreground/50 mb-1">Vehicle</span>
                <select className={`${field} [&>option]:text-foreground`} value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
                  {VEHICLES.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 mt-2">
              <button
                type="submit"
                className="flex-1 rounded-xl bg-accent text-accent-foreground font-semibold py-4 hover:bg-accent/85 transition-colors"
              >
                Get my quote on WhatsApp
              </button>
              <a
                href="tel:+2348165884235"
                className="flex items-center justify-center gap-2 rounded-xl ring-1 ring-primary-foreground/20 px-6 py-4 font-semibold hover:bg-primary-foreground/10 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call 24/7
              </a>
            </div>
          </form>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 mt-8 text-sm" aria-label="Cities we serve">
            {CITY_PAGES.map((city) => (
              <li key={city.path}>
                <Link to={city.path} className="text-primary-foreground/60 hover:text-accent transition-colors">
                  {city.navLabel.replace("Car Hire in ", "")}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Photo */}
        <div className="relative order-1 lg:order-2 h-[40vh] sm:h-[55vh] lg:h-auto">
          <img
            src={heroImage}
            alt="Black Toyota Prado from Safety Plus Car Hire, Ibadan"
            width={1600}
            height={900}
            {...{ fetchpriority: "high" }}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/10 lg:to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
