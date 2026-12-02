import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Star, ArrowRight } from "lucide-react";
import { CITY_PAGES } from "@/seo/pages";
import heroImage from "@/assets/clean/car-prado-front-cut.png";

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

  const field = "w-full bg-transparent text-foreground placeholder:text-foreground/35 text-base font-medium outline-none";

  return (
    <section id="hero" className="relative pt-16 sm:pt-20 bg-background">
      <div className="bg-ink text-primary-foreground mx-2 sm:mx-4 rounded-[2rem] overflow-hidden">
        <div className="container mx-auto px-5 sm:px-8 pt-12 sm:pt-16 lg:pt-20 pb-10 lg:pb-14">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <a
                href="https://www.google.com/search?hl=en-GB&gl=ng&kgmid=/g/11mv4ly7y5&q=Safety+plus+car+hire+services"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 text-primary-foreground pl-3 pr-4 py-2 text-sm font-medium mb-8"
              >
                <span className="flex text-accent">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </span>
                131+ reviews on Google
              </a>

              <h1 className="text-[2.6rem] leading-[0.95] sm:text-6xl xl:text-[5.25rem] font-black mb-8">
                Car rental with a driver in Lagos, Ibadan &amp; the South&#8209;West
              </h1>
              <p className="text-lg sm:text-xl text-primary-foreground/70 max-w-xl leading-relaxed">
                A clean car and a vetted driver, at your door day or night. Airport pickups, Lagos to Ibadan,
                weddings and business trips across Abeokuta, Osogbo, Ilorin, Akure and Ekiti.
              </p>
            </div>

            <div className="lg:col-span-5 relative flex justify-center">
              <div className="absolute inset-0 m-auto w-[85%] h-[85%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.22),transparent)]" aria-hidden="true" />
              <div className="absolute inset-x-10 bottom-3 h-8 rounded-[50%] bg-black/80 blur-xl" aria-hidden="true" />
              <img
                src={heroImage}
                alt="Black Toyota Prado from the Safety Plus Car Hire fleet"
                width={796}
                height={800}
                {...{ fetchpriority: "high" }}
                className="relative w-full max-w-[21rem] h-auto"
              />
              <div className="absolute left-0 top-0 rounded-2xl bg-accent text-ink px-5 py-4">
                <div className="font-display text-3xl font-black leading-none">24/7</div>
                <div className="text-sm text-ink/75 mt-1">pickups, every day</div>
              </div>
            </div>
          </div>

          {/* Quick quote bar */}
          <form
            onSubmit={getQuote}
            className="mt-10 lg:mt-12 rounded-[1.5rem] bg-background p-2 grid gap-2 lg:grid-cols-[1fr_1fr_0.8fr_0.8fr_auto] shadow-[0_20px_60px_-25px_rgba(0,0,0,0.45)]"
            aria-label="Get a quote on WhatsApp"
          >
            <label className="rounded-2xl px-5 py-3 hover:bg-secondary transition-colors">
              <span className="block text-xs font-semibold text-foreground/50 mb-0.5">Pickup</span>
              <input className={field} placeholder="Ikeja, Lagos" value={pickup} onChange={(e) => setPickup(e.target.value)} />
            </label>
            <label className="rounded-2xl px-5 py-3 hover:bg-secondary transition-colors">
              <span className="block text-xs font-semibold text-foreground/50 mb-0.5">Destination</span>
              <input className={field} placeholder="Bodija, Ibadan" value={destination} onChange={(e) => setDestination(e.target.value)} />
            </label>
            <label className="rounded-2xl px-5 py-3 hover:bg-secondary transition-colors">
              <span className="block text-xs font-semibold text-foreground/50 mb-0.5">Date</span>
              <input type="date" className={field} value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <label className="rounded-2xl px-5 py-3 hover:bg-secondary transition-colors">
              <span className="block text-xs font-semibold text-foreground/50 mb-0.5">Vehicle</span>
              <select className={field} value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
                {VEHICLES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-2xl bg-accent text-ink font-semibold px-7 py-4 hover:bg-accent/85 transition-colors"
            >
              Get a quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <ul className="flex flex-wrap gap-2" aria-label="Cities we serve">
              {CITY_PAGES.map((city) => (
                <li key={city.path}>
                  <Link
                    to={city.path}
                    className="inline-block rounded-full border border-primary-foreground/25 px-3.5 py-1.5 text-sm font-medium text-primary-foreground/85 hover:bg-accent hover:text-ink hover:border-accent transition-colors"
                  >
                    {city.navLabel.replace("Car Hire in ", "")}
                  </Link>
                </li>
              ))}
            </ul>
            <a href="tel:+2348165884235" className="flex items-center gap-2 font-semibold text-accent shrink-0">
              <Phone className="w-4 h-4" />
              Or call +234 816 588 4235
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
