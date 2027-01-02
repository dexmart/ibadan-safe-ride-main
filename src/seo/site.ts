// Single source of truth for business facts used in page copy, meta tags,
// structured data, sitemap.xml, robots.txt and llms.txt.
// If the domain ever changes, update `url` below and push.
export const SITE = {
  url: "https://www.safetypluscarhire.com",
  name: "Safety Plus Car Hire",
  alternateName: "Safety Plus Car Hire Services",
  // Company registration number (CAC), from the owner on 2026-12-28.
  rcNumber: "2785710",
  tagline: "Your Safe Ride, Anytime in Lagos, Ibadan & South-West Nigeria",
  description:
    "Safety Plus Car Hire is a 24/7 car hire and chauffeur service in Lagos, Ibadan, Abeokuta, Osogbo, Ilorin, Akure, Ekiti and Abuja, Nigeria. We provide car hire with a professional driver, airport transfers (Lagos MMIA, Ibadan, Ilorin, Akure and Abuja airports), Lagos to Ibadan trips, corporate rides, wedding cars and interstate travel across Nigeria.",
  // Cities where customers can book pickups, in display order.
  cities: ["Lagos", "Ibadan", "Abeokuta", "Osogbo", "Ilorin", "Akure", "Ekiti", "Abuja"],
  phone: "+2348165884235",
  phoneDisplay: "+234 816 588 4235",
  // The number on the Google profile. The owner confirmed on 2026-12-28 that both are his.
  phone2: "+2348077774818",
  phone2Display: "+234 807 777 4818",
  whatsapp: "https://wa.me/2348165884235",
  email: "Safetyplusventure@gmail.com",
  locality: "Ibadan",
  region: "Oyo State",
  regionCode: "NG-OY",
  country: "NG",
  countryName: "Nigeria",
  // Approximate centre of Ibadan, used for geo meta tags only.
  geo: { lat: 7.3775, lng: 3.947 },
  googleMapsUrl:
    "https://www.google.com/search?hl=en-GB&gl=ng&kgmid=/g/11mv4ly7y5&q=Safety+plus+car+hire+services",
  ogImage: "/og-image.jpg",
  // The one place for prices. The fleet, calculator, prices page, FAQs, blog and
  // llms.txt all read from here. perHour is null when a car is hired by the day only.
  rates: [
    { id: "sedan", label: "Sedan", vehicle: "Sedan (Toyota Corolla, Camry)", perDay: 80000, perHour: 10000 },
    { id: "suv", label: "Prado SUV", vehicle: "SUV (Toyota Prado)", perDay: 200000, perHour: null },
    { id: "bus", label: "Hummer bus", vehicle: "Hummer bus (7 to 14 seats)", perDay: 200000, perHour: null },
  ],
} as const;

// The offices, from the owner on 2026-12-28. The first one is the head office.
// `path` is the page of that city, which shows the same address.
export const OFFICES = [
  { city: "Ibadan", region: "Oyo State", path: "/car-hire-ibadan", street: "Opadijo House, beside Brent Mall, opposite Amuludun Radio Station, Moniya" },
  { city: "Lagos", region: "Lagos State", path: "/car-hire-lagos", street: "12 Sogunle Street, Ikeja" },
  { city: "Abuja", region: "Federal Capital Territory", path: "/car-hire-abuja", street: "Shelter Aid Plaza, Plot 237, 41 Mambolo Street, beside First Bank, Wuse Zone 2" },
  { city: "Ilorin", region: "Kwara State", path: "/car-hire-ilorin", street: "Ita Modu, opposite Ita Modu Mosque" },
  { city: "Akure", region: "Ondo State", path: "/car-hire-akure", street: "25B Road C, Phase 2, Adedeji Estate, Ado Road" },
  { city: "Osogbo", region: "Osun State", path: "/car-hire-osogbo", street: "18B Ifelodun Street, Odi-Olowo Area" },
] as const;

export const officeAddress = (office: (typeof OFFICES)[number]) => `${office.street}, ${office.city}, ${office.region}`;

export const absoluteUrl = (path = "/") =>
  `${SITE.url}${path === "/" ? "/" : path}`;

// The year in page titles. Set when the site is built, so titles like "Prices (2027)" stay current.
export const YEAR = new Date().getFullYear();

export const naira = (amount: number) => `₦${amount.toLocaleString("en-NG")}`;

export const [SEDAN_RATE, SUV_RATE, BUS_RATE] = SITE.rates;

// Copied from the Google profile. Check the numbers again before you change `checked`.
export const GOOGLE_REVIEWS = {
  rating: "4.9",
  count: 174,
  checked: "December 2026",
  url: "https://www.google.com/search?hl=en-GB&gl=ng&kgmid=/g/11mv4ly7y5&q=Safety+plus+car+hire+services",
};

// The owner confirmed these rules on 2026-12-28. New invoices start with PRICE_COVERS as the note.
export const HOURS_PER_DAY = 12;
export const PRICE_COVERS = "The price includes the driver and fuel. Toll fees are not included.";

// The owner on 2026-12-28: one price in all states, but a different price between states.
export const STATE_PRICES =
  "These prices are for trips inside one state, and they are the same in every state we serve. A trip from one state to another has a different price.";

// Price sentence used in FAQs, landing pages and blog posts.
export const RATES_TEXT = `A sedan (Toyota Corolla or Camry) with driver is ${naira(SEDAN_RATE.perDay)} per day or ${naira(SEDAN_RATE.perHour)} per hour. A Toyota Prado SUV is ${naira(SUV_RATE.perDay)} per day and a Hummer bus is ${naira(BUS_RATE.perDay)} per day. ${PRICE_COVERS} ${STATE_PRICES}`;
