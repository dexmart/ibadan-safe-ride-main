import type { Faq } from "./pages";
import { HOURS_PER_DAY, OFFICES, PRICE_COVERS, RATES_TEXT, STATE_PRICES, officeAddress } from "./site";

// Home page FAQs. Rendered in the FAQ section and as FAQPage structured data.
export const HOME_FAQS: Faq[] = [
  {
    question: "How do I book a ride?",
    answer:
      "You can book a ride by filling out our booking form on this website, calling us directly at +234 816 588 4235, or sending us a message on WhatsApp. We'll confirm your booking within minutes.",
  },
  {
    question: "What areas do you service?",
    answer:
      "We serve Lagos, Ibadan, Abeokuta, Osogbo, Ilorin, Akure, Ekiti and Abuja, and the towns around them in Lagos, Oyo, Ogun, Osun, Kwara, Ondo and Ekiti States and the FCT. We also offer long-distance trips to other major cities in Nigeria. Contact us to confirm if we cover your desired route.",
  },
  {
    question: "Where are your offices?",
    answer:
      `Our head office is at ${officeAddress(OFFICES[0])}. We also have offices in Lagos, Abuja, Ilorin, Akure and Osogbo. The Contact page has every address.`,
  },
  {
    question: "Do you offer car rental in Lagos?",
    answer:
      "Yes. We provide car rental with a driver in Lagos (Ikeja, Lekki, Victoria Island, Ikoyi, Ajah and more), Lagos airport transfers and trips between Lagos and Ibadan.",
  },
  {
    question: "Do you offer car rental in Ibadan?",
    answer:
      "Yes. Our car rentals in Ibadan come with a professional driver, anywhere in the city, including Bodija, Agodi GRA, Jericho, Ring Road, Challenge, Akobo, Oluyole and the University of Ibadan. We also do Ibadan Airport pickups and trips from Ibadan to Lagos, 24/7. Book on WhatsApp or call 0816 588 4235.",
  },
  {
    question: "How much is car rental in Ibadan per day?",
    answer:
      `${RATES_TEXT} Send your route and dates on WhatsApp and we confirm the full price before you book.`,
  },
  {
    question: "Are your vehicles air-conditioned?",
    answer:
      "Yes! All our vehicles are fully air-conditioned and regularly maintained to ensure your comfort throughout the journey.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "You can cancel or reschedule your booking up to 2 hours before the scheduled pickup time without any charges. A later cancellation can cost up to 20% of the first-day price. Our Terms of Service page has the full rules.",
  },
  {
    question: "Do you provide airport transfers?",
    answer:
      "Yes, we specialize in airport transfers, including Murtala Muhammed International Airport (MMIA) in Lagos and Ibadan Airport. Our security team checks your flight time, so we can change the pickup time if your flight is late.",
  },
  {
    question: "Are your drivers licensed and trained?",
    answer:
      "Yes. All our drivers have a valid driver's licence and a background check. Different training partners train them in safe driving and customer service.",
  },
  {
    question: "Do you check the safety of the areas you drive to?",
    answer:
      "Yes. Our security team does a security check on the areas where we work. Tell us your full route when you book, so we can check it.",
  },
  {
    question: "Is the price the same in every state?",
    answer:
      `${STATE_PRICES} Send your route on WhatsApp and we confirm the full price before you book.`,
  },
  {
    question: "Can I hire a car for multiple days?",
    answer:
      "Yes, we offer daily hire services for single or multiple days. Contact us for special rates on extended bookings.",
  },
  {
    question: "How much does car hire cost?",
    answer:
      `${RATES_TEXT} Use the price calculator for an instant estimate. We confirm the full price before you book.`,
  },
  {
    question: "How much is car rental in Lagos per day?",
    answer:
      `${RATES_TEXT} Send your route and dates on WhatsApp and we confirm the full price before you book.`,
  },
  {
    question: "Does the price include fuel and tolls?",
    answer:
      `${PRICE_COVERS} You pay the real toll cost on your route. One day is up to ${HOURS_PER_DAY} hours.`,
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, bank transfers, and mobile payments. Your invoice says when to pay. We normally ask for full payment before the trip starts.",
  },
  {
    question: "Is insurance included?",
    answer:
      "Yes, all our vehicles are fully insured for your safety and peace of mind during your journey.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "We recommend booking at least 24 hours in advance for the best choice of cars. However, we often accommodate same-day bookings based on vehicle availability.",
  },
];
