import { Link } from "react-router-dom";
import InfoLayout from "@/components/InfoLayout";
import PricingCalculator from "@/components/PricingCalculator";
import BookingForm from "@/components/BookingForm";
import { INFO_PAGES } from "@/seo/infoPages";
import { HOURS_PER_DAY, PRICE_COVERS, SITE, STATE_PRICES, absoluteUrl, naira } from "@/seo/site";
import hero from "@/assets/fleet/camry-black.webp";

const page = INFO_PAGES.pricing;

const factors = [
  ["Vehicle", "Sedans cost least. Prado SUVs and Hummer buses have the same day price."],
  ["Number of days", `You pay for each day you keep the car and driver. One day is up to ${HOURS_PER_DAY} hours.`],
  ["Short bookings", "You can hire a sedan by the hour for errands and meetings."],
  ["Route", "A trip inside one state has the same price in every state. A trip between states has a different price. You pay the toll fees."],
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
            itemOffered: { "@type": "Service", name: `${r.vehicle} with driver, per day` },
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: r.perDay,
              priceCurrency: "NGN",
              unitText: "day",
            },
          },
          ...(r.perHour
            ? [
                {
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: `${r.vehicle} with driver, per hour` },
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    price: r.perHour,
                    priceCurrency: "NGN",
                    unitText: "hour",
                  },
                },
              ]
            : []),
        ]),
      },
    ]}
    after={<BookingForm />}
  >
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <h2 className="text-4xl sm:text-5xl font-black leading-[1.02] mb-6">Daily rates</h2>
          <p className="text-lg text-muted-foreground mb-6">
            {PRICE_COVERS} One day is up to {HOURS_PER_DAY} hours. {STATE_PRICES} We confirm the full price for your route before
            you book.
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
                <th className="py-4 pr-1 sm:pr-4 font-medium">Vehicle</th>
                <th className="py-4 px-3 sm:px-4 font-medium text-right">Per day</th>
                <th className="py-4 pl-1 sm:pl-4 font-medium text-right">Per hour</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border border-y border-border">
              {SITE.rates.map((r) => (
                <tr key={r.vehicle}>
                  <td className="py-5 pr-1 sm:pr-4 font-semibold">{r.vehicle}</td>
                  <td className="py-5 px-3 sm:px-4 text-right font-display text-lg sm:text-xl font-black">{naira(r.perDay)}</td>
                  <td className="py-5 pl-1 sm:pl-4 text-right font-display text-lg sm:text-xl font-black">{r.perHour ? naira(r.perHour) : "–"}</td>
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
