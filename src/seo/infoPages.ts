import type { Faq } from "./pages";
import { GOOGLE_REVIEWS, HOURS_PER_DAY, PRICE_COVERS, OFFICES, RATES_TEXT, SITE, YEAR, officeAddress } from "./site";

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
      "Every Safety Plus service: car rental with driver, airport transfers, Lagos to Ibadan trips, chauffeur, corporate, wedding and interstate cars.",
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
          "Book an airport transfer. We cover Murtala Muhammed International Airport (MMIA) in Lagos, Ibadan Airport, and the Ilorin, Akure and Abuja airports, and we track your flight so the driver is there when you land.",
      },
      {
        question: "Can I book a car and driver for a full day?",
        answer:
          "Yes. Our chauffeur service runs by the hour, the day or for several days, for meetings, errands, events or sightseeing.",
      },
      {
        question: "Do you travel outside Lagos and Ibadan?",
        answer:
          "Yes. We pick up in Lagos, Ibadan, Abeokuta, Osogbo, Ilorin, Akure, Ekiti and Abuja, and we drive to other cities across Nigeria on interstate trips.",
      },
    ],
  },
  fleet: {
    path: "/fleet",
    navLabel: "Our Fleet",
    title: "Cars & Buses for Hire in Lagos & Ibadan | Safety Plus",
    description:
      "Corolla and Camry sedans, Prado SUVs and Hummer buses for hire with a driver in Lagos and Ibadan, all air-conditioned. WhatsApp or call 0816 588 4235.",
    h1: "Our fleet: sedans, SUVs and buses with a driver",
    intro:
      "A well-kept fleet, cleaned and checked before every trip. Every vehicle is air-conditioned, insured and comes with a professional driver.",
    faqs: [
      {
        question: "What cars do you have?",
        answer:
          "Toyota Corolla and Camry sedans for up to 4 passengers, Toyota Prado SUVs for up to 6, Hummer buses for 7 to 14 passengers and larger buses for groups.",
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
    path: "/car-rental-prices",
    navLabel: "Pricing",
    title: `Car Rental Prices in Lagos & Ibadan (${YEAR}) | Safety Plus`,
    description:
      "Car rental with driver prices in Lagos and Ibadan: daily rates for sedans, Prado SUVs and Hummer buses, plus a free price calculator.",
    h1: "Car rental prices in Lagos and Ibadan",
    intro:
      "Clear starting rates for every vehicle, so you know roughly what a trip costs before you call. We always confirm the full price before you book.",
    faqs: [
      {
        question: "How much is car rental in Lagos per day?",
        answer:
          `${RATES_TEXT} Send your route and dates on WhatsApp and we confirm the full price before you book.`,
      },
      {
        question: "How much does a car with driver from Lagos to Ibadan cost?",
        answer:
          `Lagos and Ibadan are in different states, so this trip has its own price. Send your pickup and drop-off addresses on WhatsApp and tell us if you need a return trip. We confirm the full price before you book. ${PRICE_COVERS}`,
      },
      {
        question: "Does the price include fuel and tolls?",
        answer:
          `${PRICE_COVERS} You pay the real toll cost on your route. One day is up to ${HOURS_PER_DAY} hours.`,
      },
      {
        question: "What affects the price?",
        answer:
          "The vehicle type, the number of days you keep the car and driver, and the tolls on your route. A trip from one state to another has a different price from a trip inside one state.",
      },
      {
        question: "How can I pay?",
        answer: "We accept cash, bank transfer and mobile payments.",
      },
      {
        question: "Can I cancel a booking?",
        answer:
          "You can cancel or reschedule up to 2 hours before pickup at no charge. A later cancellation can cost up to 20% of the first-day price. Our Terms of Service page has the full rules.",
      },
    ],
  },
  about: {
    path: "/about",
    navLabel: "About Us",
    title: "About Safety Plus Car Hire | Ibadan & Lagos",
    description:
      `Safety Plus Car Hire is a 24/7 car rental and chauffeur service in Ibadan and Lagos with vetted drivers and a ${GOOGLE_REVIEWS.rating} rating on Google.`,
    h1: "About Safety Plus Car Hire",
    intro:
      "We are a car hire and chauffeur service based in Ibadan, driving customers across Lagos, Ibadan, Abuja and the South-West, day and night.",
    faqs: [
      {
        question: "Where is Safety Plus Car Hire based?",
        answer:
          `Our head office is at ${officeAddress(OFFICES[0])}. We also have offices in Lagos, Abuja, Ilorin, Akure and Osogbo, and we serve Abeokuta and Ekiti too.`,
      },
      {
        question: "Are your drivers vetted?",
        answer:
          "Yes. All our drivers have a valid driver's licence and a background check. Different training partners train them in safe driving and customer service.",
      },
      {
        question: "Is Safety Plus Car Hire a registered business?",
        answer: `Yes. Our registration number with the Corporate Affairs Commission (CAC) is RC ${SITE.rcNumber}.`,
      },
      {
        question: "What do customers say about you?",
        answer:
          `Our average rating on Google is ${GOOGLE_REVIEWS.rating} out of 5, from ${GOOGLE_REVIEWS.count} reviews (${GOOGLE_REVIEWS.checked}). You can read every review on our Google profile.`,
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
          "We recommend at least 24 hours ahead for the best choice of cars, but we often handle same-day bookings when a car is free.",
      },
      {
        question: "Do you answer at night?",
        answer: "Yes. We take calls and WhatsApp messages 24 hours a day, 7 days a week.",
      },
    ],
  },
};

export const INFO_PAGE_LIST = Object.values(INFO_PAGES);
