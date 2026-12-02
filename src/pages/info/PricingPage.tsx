import { Link } from "react-router-dom";
import InfoLayout from "@/components/InfoLayout";
import PricingCalculator from "@/components/PricingCalculator";
import BookingForm from "@/components/BookingForm";
import { INFO_PAGES } from "@/seo/infoPages";
import { SITE, absoluteUrl } from "@/seo/site";
import hero from "@/assets/tush/prado-front.jpg";

const page = INFO_PAGES.pricing;
const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

const factors = [
  ["Vehicle", "Sedans cost least, then Prado SUVs, minibuses and buses."],
  ["Distance", "Charged per km for trips between cities, such as Lagos to Ibadan."],
  ["Time", "Charged per hour when you keep the car and driver for errands, meetings or events."],
  ["Waiting and returns", "Return trips and long waits are priced into your quote up front."],
];

const PricingPage = () => (
  <InfoLayout
    page={page}
    image={hero}
    schema={[
      {
        "@type": "OfferCatalog",
        name: "Safety Plus Car Hire rates",
        url: absoluteUrl(page.path),
        itemListElement: SITE.rates.flatMap((r) => [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: `${r.vehicle} with driver, hourly` },
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: r.perHour,
              priceCurrency: "NGN",
              unitText: "hour",
            },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: `${r.vehicle} with driver, per km` },
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: r.perKm,
              priceCurrency: "NGN",
              unitText: "km",
            },
          },
        ]),
      },
    ]}
    after={<BookingForm />}
  >
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <h2 className="text-4xl sm:text-5xl font-black leading-[1.02] mb-6">Starting rates</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Every rate includes the car and a professional driver. These are estimates. Your final price depends on
            the route, traffic and how long you need the car.
          </p>
          <p className="text-muted-foreground">
            Not sure which car? See{" "}
            <Link to="/fleet" className="font-semibold text-foreground underline underline-offset-4">
              our fleet
            </Link>
            .
          </p>
        </div>
        <div className="lg:col-span-7 overflow-x-auto">
          <table className="w-full text-left border-t border-border">
            <thead>
              <tr className="text-sm text-muted-foreground">
                <th className="py-4 pr-4 font-medium">Vehicle</th>
                <th className="py-4 px-4 font-medium text-right">Per hour</th>
                <th className="py-4 pl-4 font-medium text-right">Per km</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border border-y border-border">
              {SITE.rates.map((r) => (
                <tr key={r.vehicle}>
                  <td className="py-5 pr-4 font-semibold">{r.vehicle}</td>
                  <td className="py-5 px-4 text-right font-display text-xl font-black">{naira(r.perHour)}</td>
                  <td className="py-5 pl-4 text-right font-display text-xl font-black">{naira(r.perKm)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section className="py-20 lg:py-28 bg-secondary">
      <div className="container mx-auto px-5 sm:px-8">
        <h2 className="text-4xl sm:text-5xl font-black leading-[1.02] mb-12">What affects the price</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {factors.map(([title, text]) => (
            <div key={title} className="rounded-[1.5rem] bg-card ring-1 ring-border p-6">
              <h3 className="text-xl font-bold mb-2">{title}</h3>
              <p className="text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <PricingCalculator />
  </InfoLayout>
);

export default PricingPage;
