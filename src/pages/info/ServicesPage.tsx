import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import InfoLayout from "@/components/InfoLayout";
import BookingForm from "@/components/BookingForm";
import { INFO_PAGES } from "@/seo/infoPages";
import { CITY_PAGES, SERVICE_PAGES, type LandingPage } from "@/seo/pages";
import { PAGE_IMAGES } from "@/lib/pageImages";
import { serviceSchema } from "@/seo/schema";
import { absoluteUrl } from "@/seo/site";
import hero from "@/assets/fleet/hummer-bus.webp";

const page = INFO_PAGES.services;

const PageCard = ({ item }: { item: LandingPage }) => (
  <Link
    to={item.path}
    className="group rounded-[1.5rem] bg-card ring-1 ring-border overflow-hidden flex flex-col hover:ring-ink transition-shadow"
  >
    <div className="aspect-[16/9] overflow-hidden">
      <img
        src={PAGE_IMAGES[item.image]}
        alt={item.imageAlt}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
    </div>
    <div className="p-6 flex flex-col flex-1">
      <p className="text-sm font-medium text-muted-foreground mb-1">{item.eyebrow}</p>
      <h3 className="text-2xl font-bold mb-2">{item.navLabel}</h3>
      <p className="text-muted-foreground mb-5">{item.description}</p>
      <span className="mt-auto inline-flex items-center gap-2 font-semibold">
        See details
        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
      </span>
    </div>
  </Link>
);

const ServicesPage = () => (
  <InfoLayout
    page={page}
    image={hero}
    schema={[
      serviceSchema({
        name: "Car rental with driver in Lagos, Ibadan and South-West Nigeria",
        serviceType: "Car hire with driver",
        description: page.description,
        path: page.path,
        areaServed: ["Lagos", "Ibadan", "Abeokuta", "Osogbo", "Ilorin", "Akure", "Ekiti State", "Abuja", "Nigeria"],
      }),
      {
        "@type": "ItemList",
        name: "Safety Plus Car Hire services and cities",
        itemListElement: [...SERVICE_PAGES, ...CITY_PAGES].map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.navLabel,
          url: absoluteUrl(item.path),
        })),
      },
    ]}
    after={<BookingForm />}
  >
    <section className="py-20 lg:py-28 bg-secondary">
      <div className="container mx-auto px-5 sm:px-8">
        <h2 className="text-4xl sm:text-5xl font-black leading-[1.02] mb-12">What we do</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {SERVICE_PAGES.map((item) => (
            <PageCard key={item.path} item={item} />
          ))}
        </div>
      </div>
    </section>
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-5 sm:px-8">
        <h2 className="text-4xl sm:text-5xl font-black leading-[1.02] mb-12">Cities we pick up in</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {CITY_PAGES.map((item) => (
            <PageCard key={item.path} item={item} />
          ))}
        </div>
      </div>
    </section>
  </InfoLayout>
);

export default ServicesPage;
