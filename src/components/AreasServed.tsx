import { Link } from "react-router-dom";
import { CITY_PAGES } from "@/seo/pages";

const AreasServed = () => {
  return (
    <section id="areas" className="py-20 lg:py-28 bg-ink text-primary-foreground">
      <div className="container mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.02] mb-6">
            Car hire and car rental in Lagos, Ibadan, Abuja and the South-West
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-md mb-8">
            We pick you up in eight areas and drive anywhere in Nigeria from there, with airport
            transfers at Lagos, Ibadan, Ilorin, Akure and Abuja.
          </p>
          <p className="text-lg text-primary-foreground/70 max-w-md mb-8">
            In Lagos we offer{" "}
            <Link to="/car-hire-lagos" className="text-accent hover:underline underline-offset-4">
              car rental in Lagos with a driver
            </Link>{" "}
            and{" "}
            <Link to="/luxury-car-rental-lagos" className="text-accent hover:underline underline-offset-4">
              luxury car rental in Lagos
            </Link>{" "}
            for VIPs and weddings. New to the city? Read our{" "}
            <Link
              to="/blog/car-rental-in-lagos-nigeria"
              className="text-accent hover:underline underline-offset-4"
            >
              guide to car rental in Lagos, Nigeria
            </Link>{" "}
            before you book.
          </p>
          <Link to="/areas-we-serve" className="font-semibold text-accent hover:underline underline-offset-4">
            See every area we serve
          </Link>
        </div>

        <ul className="lg:col-span-7 divide-y divide-primary-foreground/15 border-y border-primary-foreground/15">
          {CITY_PAGES.map((page) => (
            <li key={page.path}>
              <Link to={page.path} className="group flex items-baseline justify-between gap-4 py-4 sm:py-5">
                <span className="font-display text-3xl sm:text-5xl font-black group-hover:text-accent transition-colors">
                  {page.navLabel.replace("Car Hire in ", "")}
                </span>
                <span className="text-sm text-primary-foreground/55 text-right">{page.eyebrow}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AreasServed;
