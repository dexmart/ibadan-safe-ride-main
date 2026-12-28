import InfoLayout from "@/components/InfoLayout";
import BookingForm from "@/components/BookingForm";
import { INFO_PAGES } from "@/seo/infoPages";
import { BUS_RATE, PRICE_COVERS, SEDAN_RATE, STATE_PRICES, SUV_RATE, absoluteUrl, naira } from "@/seo/site";
import hero from "@/assets/fleet/prado-side.webp";
import sedan from "@/assets/fleet/camry-gold.webp";
import sedan2 from "@/assets/fleet/camry-black.webp";
import suv from "@/assets/fleet/prado-front.webp";
import bus from "@/assets/fleet/hummer-bus.webp";
import coach from "@/assets/fleet/coach.webp";

const page = INFO_PAGES.fleet;

const vehicles = [
  {
    name: "Executive sedans",
    models: "Toyota Corolla and Toyota Camry",
    seats: "Up to 4 passengers",
    bestFor: "Airport pickups, business meetings, Lagos to Ibadan for one or two people",
    images: [sedan, sedan2],
    rate: SEDAN_RATE,
  },
  {
    name: "Luxury SUVs",
    models: "Toyota Prado",
    seats: "Up to 6 passengers",
    bestFor: "Families, VIP guests, weddings, long roads and extra luggage",
    images: [suv, hero],
    rate: SUV_RATE,
  },
  {
    name: "Hummer buses",
    models: "Executive minibus",
    seats: "7 to 14 passengers",
    bestFor: "Staff transport, wedding guests, church and school groups",
    images: [bus],
    rate: BUS_RATE,
  },
  {
    name: "Larger buses",
    models: "On request",
    seats: "Large groups",
    bestFor: "Events, conferences and group interstate trips",
    images: [coach],
    rate: null,
  },
];

const FleetPage = () => (
  <InfoLayout
    page={page}
    image={hero}
    schema={[
      {
        "@type": "OfferCatalog",
        name: "Safety Plus Car Hire fleet",
        url: absoluteUrl(page.path),
        itemListElement: vehicles.map((v) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: `${v.name} with driver (${v.models})` },
          ...(v.rate && {
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: v.rate.perDay,
              priceCurrency: "NGN",
              unitText: "day",
            },
          }),
        })),
      },
    ]}
    after={<BookingForm />}
  >
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-5 sm:px-8 space-y-16 lg:space-y-24">
        {vehicles.map((v, i) => (
          <article key={v.name} className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div
              className={`lg:col-span-7 grid gap-4 ${
                i % 2 ? "lg:order-2" : ""
              }`}
            >
              {v.images.length ? (
                v.images.map((img, k) => (
                  <img
                    key={k}
                    src={img}
                    alt={`${v.name} for hire with a driver (${v.models})`}
                    loading="lazy"
                    className={`w-full object-cover rounded-[1.5rem] ${img === hero ? "aspect-[4/3]" : "aspect-[16/9]"}`}
                  />
                ))
              ) : (
                <div className="w-full aspect-[16/7] rounded-[1.5rem] bg-ink text-primary-foreground flex items-center justify-center p-8 text-center">
                  <p className="font-display text-2xl font-black">Ask us for bus availability on your date</p>
                </div>
              )}
            </div>
            <div className="lg:col-span-5">
              <h2 className="text-4xl sm:text-5xl font-black leading-[1.02] mb-3">{v.name}</h2>
              <p className="text-lg text-muted-foreground mb-8">{v.models}</p>
              <dl className="divide-y divide-border border-y border-border">
                <div className="flex justify-between gap-6 py-4">
                  <dt className="text-muted-foreground">Seats</dt>
                  <dd className="font-semibold text-right">{v.seats}</dd>
                </div>
                <div className="flex justify-between gap-6 py-4">
                  <dt className="text-muted-foreground">Best for</dt>
                  <dd className="font-semibold text-right">{v.bestFor}</dd>
                </div>
                <div className="flex justify-between gap-6 py-4">
                  <dt className="text-muted-foreground">Price</dt>
                  {v.rate ? (
                    <dd className="font-display text-2xl font-black text-right">
                      {naira(v.rate.perDay)}
                      <span className="text-sm font-medium text-muted-foreground">/day</span>
                      {v.rate.perHour && (
                        <span className="block text-sm font-medium text-muted-foreground">
                          or {naira(v.rate.perHour)} per hour
                        </span>
                      )}
                    </dd>
                  ) : (
                    <dd className="font-semibold text-right">Ask us on WhatsApp</dd>
                  )}
                </div>
              </dl>
            </div>
          </article>
        ))}
        <p className="text-muted-foreground max-w-3xl">
          Every vehicle comes with a professional driver, air-conditioning and insurance. {PRICE_COVERS} {STATE_PRICES} We
          confirm the exact price for your route before you book. Pictures are for illustration, so the exact car can look different.
        </p>
      </div>
    </section>
  </InfoLayout>
);

export default FleetPage;
