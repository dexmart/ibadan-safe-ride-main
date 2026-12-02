import type { Faq } from "./pages";

// Top-level pages (Services, Fleet, Pricing, About, Contact).
// Used by the pages themselves, the prerender script, sitemap.xml and llms.txt.
export type InfoPage = {
  path: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  faqs: Faq[];
};

export const INFO_PAGES: Record<"services" | "fleet" | "pricing" | "about" | "contact", InfoPage> = {
  services: {
    path: "/services",
    navLabel: "Services",
    title: "Car Rental Services in Lagos & Ibadan | Safety Plus",
    description:
      "Every Safety Plus service in one place: car rental with driver, airport transfers, Lagos to Ibadan trips, chauffeur, corporate, wedding and interstate cars, 24/7.",
    h1: "Car rental services across Lagos, Ibadan and the South-West",
    intro:
      "Every booking comes with a clean, air-conditioned car and a professional driver. Pick the service that fits your trip, or send us your route on WhatsApp and we will match the right car.",
    faqs: [
      {
        question: "Do all your cars come with a driver?",
        answer:
          "Yes. Every Safety Plus booking includes a licensed, background-checked driver who knows the roads in Lagos, Ibadan and the South-West.",
      },
      {
        question: "Which service should I book for a flight?",
        answer:
          "Book an airport transfer. We cover Murtala Muhammed International Airport (MMIA) in Lagos, Ibadan Airport, Ilorin and Akure airports, and we track your flight so the driver is there when you land.",
      },
      {
        question: "Can I book a car and driver for a full day?",
        answer:
          "Yes. Our chauffeur service runs by the hour, the day or for several days, for meetings, errands, events or sightseeing.",
      },
      {
        question: "Do you travel outside Lagos and Ibadan?",
        answer:
          "Yes. We pick up in Lagos, Ibadan, Abeokuta, Osogbo, Ilorin, Akure and Ekiti and drive to cities across Nigeria, including Abuja, on interstate trips.",
      },
    ],
  },
  fleet: {
    path: "/fleet",
    navLabel: "Our Fleet",
    title: "Our Fleet: Sedans, Prado SUVs & Buses | Safety Plus",
    description:
      "See the Safety Plus fleet: Toyota Corolla and Camry sedans, Toyota Prado SUVs, minibuses and buses, each with a driver, air-conditioning and hourly rates.",
    h1: "Our fleet: sedans, SUVs and buses with a driver",
    intro:
      "Real cars from our own fleet, cleaned and checked before every trip. Every vehicle is air-conditioned, insured and comes with a professional driver.",
    faqs: [
      {
        question: "What cars do you have?",
        answer:
          "Toyota Corolla and Camry sedans for up to 4 passengers, Toyota Prado SUVs for up to 6, minibuses for 7 to 14 passengers and larger buses for groups.",
      },
      {
        question: "Can I choose a specific car model?",
        answer:
          "Yes. Tell us the model you want when you book, such as a Toyota Prado for a wedding or a Camry for a business trip, and we confirm what is available for your date.",
      },
      {
        question: "Are the cars air-conditioned and insured?",
        answer: "Yes. All our vehicles are air-conditioned, insured and regularly maintained.",
      },
      {
        question: "Which car is best for an airport pickup with luggage?",
        answer:
          "For one or two travellers a sedan is enough. For families or several suitcases, book a Toyota Prado SUV or a minibus. Tell us how many bags you have and we match the car.",
      },
    ],
  },
  pricing: {
    path: "/pricing",
    navLabel: "Pricing",
    title: "Car Rental Prices in Lagos & Ibadan (2026) | Safety Plus",
    description:
      "Car rental with driver prices in Lagos and Ibadan: hourly and per-km rates for sedans, Prado SUVs, minibuses and buses, what affects the price, and a free calculator.",
    h1: "Car rental prices in Lagos and Ibadan",
    intro:
      "Clear starting rates for every vehicle, so you know roughly what a trip costs before you call. We always confirm the full price before you book.",
    faqs: [
      {
        question: "How much is car rental in Lagos per day?",
        answer:
          "It depends on how many hours you need the car and how far you go. As a guide, a sedan with driver is about ₦2,500 an hour and an SUV about ₦3,500 an hour, plus distance. Send your route and times on WhatsApp and we give you a fixed price for the day before you book.",
      },
      {
        question: "How much does a car with driver from Lagos to Ibadan cost?",
        answer:
          "Lagos to Ibadan is about 130 km. At our estimated sedan rate of ₦200 per km, the distance part is about ₦26,000 one way, plus time. SUVs cost more. Send your pickup and drop-off addresses and we confirm an exact price.",
      },
      {
        question: "What affects the price?",
        answer:
          "The vehicle type, the distance, how long you keep the car and driver, waiting time, and whether the trip is one-way or a return.",
      },
      {
        question: "How can I pay?",
        answer: "We accept cash, bank transfer and mobile payments.",
      },
      {
        question: "Can I cancel a booking?",
        answer:
          "You can cancel or reschedule up to 2 hours before pickup at no charge. Cancellations within 2 hours may incur a small fee.",
      },
    ],
  },
  about: {
    path: "/about",
    navLabel: "About Us",
    title: "About Safety Plus Car Hire | Ibadan & Lagos",
    description:
      "Safety Plus Car Hire is a 24/7 car rental and chauffeur service in Ibadan and Lagos with vetted drivers, clean cars and 131+ five-star Google reviews.",
    h1: "About Safety Plus Car Hire",
    intro:
      "We are a car hire and chauffeur service based in Ibadan, driving customers across Lagos, Ibadan and the South-West every day and night.",
    faqs: [
      {
        question: "Where is Safety Plus Car Hire based?",
        answer:
          "We are based in Ibadan, Oyo State, and serve Lagos, Ibadan, Abeokuta, Osogbo, Ilorin, Akure and Ekiti, with interstate trips across Nigeria.",
      },
      {
        question: "Are your drivers vetted?",
        answer:
          "Yes. All our drivers are licensed, background-checked and trained in safe driving and customer service.",
      },
      {
        question: "What do customers say about you?",
        answer:
          "We have 131+ five-star reviews on Google. Customers mention punctual pickups, clean cars, polite drivers and fair, transparent prices.",
      },
      {
        question: "Are you open 24 hours?",
        answer: "Yes. We take bookings and run pickups 24 hours a day, 7 days a week.",
      },
    ],
  },
  contact: {
    path: "/contact",
    navLabel: "Contact Us",
    title: "Contact Safety Plus Car Hire | Call or WhatsApp 24/7",
    description:
      "Book a car with driver in Lagos or Ibadan: call or WhatsApp +234 816 588 4235, email Safetyplusventure@gmail.com, or send your trip details online. Open 24/7.",
    h1: "Contact us and book a ride",
    intro:
      "The fastest way to book is WhatsApp. Send your pickup, destination, date and time and we confirm the car, driver and price, usually within minutes.",
    faqs: [
      {
        question: "What is the quickest way to book?",
        answer:
          "Message us on WhatsApp at +234 816 588 4235 with your pickup, destination, date and time. You can also call the same number or use the booking form on this page.",
      },
      {
        question: "How far in advance should I book?",
        answer:
          "We recommend at least 24 hours ahead for guaranteed availability, but we often handle same-day bookings when a car is free.",
      },
      {
        question: "Do you answer at night?",
        answer: "Yes. We take calls and WhatsApp messages 24 hours a day, 7 days a week.",
      },
    ],
  },
};

export const INFO_PAGE_LIST = Object.values(INFO_PAGES);
