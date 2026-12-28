import { Link } from "react-router-dom";
import fleetPradoBlue from "@/assets/fleet/prado-front.webp";
import fleetCamry from "@/assets/fleet/camry-gold.webp";
import fleetBus from "@/assets/fleet/hummer-bus.webp";
import { BUS_RATE, SEDAN_RATE, SUV_RATE, naira } from "@/seo/site";

const fleet = [
  { image: fleetCamry, title: "Executive sedan", models: "Toyota Corolla, Camry", seats: "Up to 4", rate: SEDAN_RATE, use: "Airport runs and business trips" },
  { image: fleetPradoBlue, title: "Luxury SUV", models: "Toyota Prado", seats: "Up to 6", rate: SUV_RATE, use: "Families, VIPs and long roads" },
  { image: fleetBus, title: "Hummer bus", models: "Executive minibus", seats: "7 to 14", rate: BUS_RATE, use: "Weddings, teams and group travel" },
];

const Fleet = () => {
  return (
    <section id="fleet" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.02]">Our fleet</h2>
          <div className="max-w-md">
            <p className="text-lg text-muted-foreground mb-3">
              Every car comes with a driver. Prices are per day for trips inside one state. They include fuel, but not toll fees. A trip between states has a different price. You can also hire a sedan by the hour.
            </p>
            <Link to="/fleet" className="font-semibold underline underline-offset-4 mr-6">
              See the full fleet
            </Link>
            <Link to="/car-rental-prices" className="font-semibold underline underline-offset-4">
              All prices
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {fleet.map((car) => (
            <article key={car.title} className="group rounded-2xl bg-card ring-1 ring-border overflow-hidden flex flex-col">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={car.image}
                  alt={`${car.title} (${car.models}) for hire in Ibadan and Lagos`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-bold">{car.title}</h3>
                <p className="text-muted-foreground mb-6">{car.models}. {car.use}.</p>
                <div className="mt-auto flex items-end justify-between border-t border-border pt-5">
                  <div>
                    <div className="text-xs text-muted-foreground">Seats</div>
                    <div className="font-semibold">{car.seats}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">
                      {car.rate.perHour ? `or ${naira(car.rate.perHour)} per hour` : "With driver"}
                    </div>
                    <div className="font-display text-2xl font-black">
                      {naira(car.rate.perDay)}
                      <span className="text-sm font-medium text-muted-foreground">/day</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
