// Content for the location and service landing pages. Each entry becomes a
// prerendered route (see scripts/prerender.mjs), an entry in sitemap.xml and
// a line in llms.txt.

import { OFFICES, PRICE_COVERS, RATES_TEXT, officeAddress } from "./site";

export type Faq = { question: string; answer: string };

export type LandingPage = {
  kind: "city" | "service";
  path: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string[];
  image: "prado-black" | "prado-blue" | "prado-side" | "camry" | "camry-black" | "bus" | "interior";
  imageAlt: string;
  serviceType: string;
  areaServed: string[];
  highlights: { title: string; text: string }[];
  areasHeading: string;
  areas: string[];
  faqs: Faq[];
  related: string[];
};

export const IBADAN_AREAS = [
  "Bodija", "Agodi GRA", "Jericho", "Iyaganku", "Oluyole Estate", "Ring Road",
  "Challenge", "Dugbe", "Mokola", "Sango", "University of Ibadan (UI)", "Ojoo",
  "Akobo", "Samonda", "Apata", "Iwo Road", "Moniya", "Alalubosa GRA", "Felele",
  "Idi-Ishin", "Odo-Ona", "Gate",
];

export const LAGOS_AREAS = [
  "Ikeja", "Ikeja GRA", "Lekki", "Victoria Island", "Ikoyi", "Ajah", "Surulere",
  "Yaba", "Maryland", "Magodo", "Gbagada", "Ogba", "Ikorodu", "Festac", "Apapa",
  "Oshodi", "Ojota", "Berger",
];

export const INTERSTATE_DESTINATIONS = [
  "Lagos", "Abeokuta", "Ijebu-Ode", "Sagamu", "Ogbomoso", "Oyo", "Iseyin",
  "Saki", "Osogbo", "Ile-Ife", "Ilesa", "Ilorin", "Akure", "Ado-Ekiti",
  "Ondo", "Benin City", "Abuja",
];

export const LANDING_PAGES: LandingPage[] = [
  {
    kind: "city",
    path: "/car-hire-lagos",
    navLabel: "Car Hire in Lagos",
    title: "Car Hire and Car Rental in Lagos, Nigeria | Safety Plus",
    description:
      "Car hire and car rental with a driver in Lagos, Nigeria: Ikeja, Lekki, VI, Ikoyi, Ajah. Airport pickups and Ibadan trips. WhatsApp or call 0816 588 4235.",
    h1: "Car Hire and Car Rental in Lagos, Nigeria, With a Driver",
    eyebrow: "Lagos State",
    intro: [
      "Looking for car rental in Lagos? Safety Plus Car Hire rents out clean, air-conditioned sedans, SUVs and buses with a professional driver for meetings, errands, events, airport runs or a full day around the city.",
      "We cover the Lagos mainland and island, including Ikeja, Lekki, Victoria Island, Ikoyi, Ajah, Surulere and Yaba, and we run daily trips between Lagos and Ibadan. Our drivers are courteous, background-checked and used to Lagos traffic.",
      "Every car hire in Lagos comes with a driver, so you never have to deal with parking, fuel queues or finding your way. Tell us your pickup point, stops and times on WhatsApp and we send a clear quote before you book.",
      "Our car rental in Lagos, Nigeria works for people who live here and for visitors flying in from abroad or from other states. Rent by the hour for a few errands, by the day for meetings across the island and mainland, or for several days if you are in town for a wedding or a work trip. For VIP guests we have Toyota Prado SUVs and Camry sedans for luxury car rental in Lagos.",
      "Lagos traffic is the main thing to plan around. A trip from Ikeja to Lekki or Victoria Island can take under an hour early in the morning and two hours or more at rush hour, so your driver picks the route (Third Mainland Bridge, Eko Bridge or the Lekki-Ikoyi link) and the leaving time with you. With car hire in Lagos, Nigeria the car waits for you between stops, so one booking can cover a meeting in VI, lunch in Ikoyi and a drop-off back on the mainland.",
    ],
    image: "prado-black",
    imageAlt: "Black Toyota Prado SUV for car rental in Lagos with a driver",
    serviceType: "Car hire with driver",
    areaServed: ["Lagos", "Ikeja", "Lekki", "Victoria Island", "Ikoyi", "Lagos State"],
    highlights: [
      { title: "Island and mainland", text: "Pickups across Lagos Island, Lekki, VI, Ikoyi, Ikeja and the mainland." },
      { title: "Airport pickups at MMIA", text: "Meet-and-greet at Murtala Muhammed International Airport, Ikeja." },
      { title: "Lagos to Ibadan and beyond", text: "One-way or return trips to Ibadan and other South-West cities." },
      { title: "Corporate and events", text: "Executive cars for business visitors, conferences, weddings and parties." },
    ],
    areasHeading: "Areas we cover in Lagos",
    areas: LAGOS_AREAS,
    faqs: [
      {
        question: "Do you offer car hire in Lagos?",
        answer:
          "Yes. Safety Plus Car Hire provides car hire with a driver in Lagos, including Ikeja, Lekki, Victoria Island, Ikoyi, Ajah, Surulere and Yaba, as well as airport transfers and trips between Lagos and Ibadan.",
      },
      {
        question: "Can I hire a car in Lagos and travel to Ibadan?",
        answer:
          "Yes. Lagos to Ibadan is one of our most popular routes. We offer one-way and return trips, and the journey on the Lagos–Ibadan Expressway usually takes about 2 to 3 hours depending on traffic.",
      },
      {
        question: "Do your drivers know Lagos?",
        answer:
          "Yes. Our drivers are experienced with Lagos roads and traffic and plan the route around them.",
      },
      {
        question: "How much is car rental in Lagos per day?",
        answer:
          `${RATES_TEXT} Send your route and dates on WhatsApp and we confirm the full price before you book.`,
      },
      {
        question: "Do you have executive or luxury cars in Lagos?",
        answer:
          "Yes. For VIP guests, business visitors and weddings we send a Toyota Prado SUV or a Toyota Camry, cleaned before every trip and driven by a well-presented driver. See our luxury car rental in Lagos page, or tell us the occasion when you book and we match the car to it.",
      },
      {
        question: "Do you offer self-drive car rental in Lagos?",
        answer:
          "No. Every booking with Safety Plus comes with a professional driver, so there is no self-drive option. That keeps you safe on Lagos roads and means you do not need a local licence or to know the city. You still choose the car, the stops and the hours.",
      },
      {
        question: "Do you offer car rental in Ikeja?",
        answer:
          "Yes. We pick up across Ikeja, Ikeja GRA, Allen, Alausa, Ogba and Maryland, and Ikeja is also where Murtala Muhammed Airport is. Hire a car with a driver by the hour or for the day for meetings, errands or airport runs.",
      },
      {
        question: "Do you offer car rental in Lekki, Victoria Island and Ikoyi?",
        answer:
          "Yes. We cover Lekki Phase 1, Chevron, Ajah, Victoria Island and Ikoyi. Our drivers know the island roads and the Third Mainland and Lekki-Ikoyi links, and can take you to the mainland or the airport the same day.",
      },
      {
        question: "Can I hire a car in Lagos for just a few hours?",
        answer:
          "Yes. You can hire a car with a driver in Lagos by the hour for meetings, shopping or errands, or for a full day. Tell us your pickup time and stops on WhatsApp and we quote for the hours you need.",
      },
      {
        question: "Can you pick me up from Murtala Muhammed Airport?",
        answer:
          "Yes. We do meet-and-greet pickups at Murtala Muhammed International Airport (MMIA), Ikeja, for local and international arrivals, then drive you anywhere in Lagos or on to Ibadan. Send your flight number on WhatsApp when you book.",
      },
      {
        question: "How long does it take to drive between the Lagos mainland and the island?",
        answer:
          "It depends on the time of day. Ikeja to Victoria Island or Lekki can take under an hour early in the morning or late at night, and two hours or more at rush hour. When you book, tell us your first appointment and we suggest a pickup time that allows for traffic.",
      },
      {
        question: "Is car hire in Lagos available at night and on weekends?",
        answer:
          "Yes. We run 24/7, including weekends and public holidays, for late airport pickups, evening events and early starts. Book ahead on WhatsApp for very early or late trips so we can confirm a driver.",
      },
      {
        question: "How do I book car hire in Lagos?",
        answer:
          "Fill in the booking form on this page, call +234 816 588 4235 or send us a WhatsApp message with your pickup point, destination, date and time. We confirm within minutes.",
      },
    ],
    related: ["/lagos-airport-transfer", "/lagos-to-ibadan-car-hire", "/luxury-car-rental-lagos", "/corporate-car-hire"],
  },
  {
    kind: "city",
    path: "/car-hire-ibadan",
    navLabel: "Car Hire in Ibadan",
    title: "Car Hire in Ibadan, Nigeria | Car Rental | Safety Plus",
    description:
      "Ibadan car hire service with a driver: car rental anywhere in Ibadan, Nigeria, from Bodija and UI to Ring Road and Oluyole. WhatsApp or call 0816 588 4235.",
    h1: "Car Hire and Car Rental in Ibadan, Nigeria, With a Professional Driver",
    eyebrow: "Ibadan, Oyo State",
    intro: [
      "Safety Plus Car Hire is based in Ibadan. We move people around the city safely, every day. Whether you need a car for a few hours, a full day or a whole week, we send a clean, air-conditioned vehicle and a courteous, background-checked driver to wherever you are.",
      "We cover every part of Ibadan, from Bodija and Agodi GRA to Ring Road, Challenge, Akobo and the University of Ibadan, and we are available 24 hours a day, 7 days a week. Book by phone, WhatsApp or the form below and we confirm within minutes.",
      "Every car rental in Ibadan comes with a driver, so you don't have to worry about parking, fuel or finding your way around the city. Send your pickup point, stops and times on WhatsApp and we reply with a clear quote before you book.",
      "Looking for car hire in Ibadan for a visit, a wedding, a business trip or a run to Lagos? Our Ibadan car hire service covers all of these, and the same driver can stay with you for the whole booking.",
    ],
    image: "camry",
    imageAlt: "Toyota Camry available for car hire in Ibadan",
    serviceType: "Car hire with driver",
    areaServed: ["Ibadan", "Oyo State"],
    highlights: [
      { title: "Hourly, daily or weekly hire", text: "Pay only for the time you need, from a short errand to a multi-day booking." },
      { title: "Driver included", text: "Experienced, licensed drivers who know Ibadan's roads, traffic and shortcuts." },
      { title: "Sedans, SUVs and buses", text: "Toyota Corolla and Camry sedans, Toyota Prado SUVs, minibuses and buses." },
      { title: "24/7 availability", text: "Early flights, late events and same-day bookings, subject to availability." },
    ],
    areasHeading: "Areas we cover in Ibadan",
    areas: IBADAN_AREAS,
    faqs: [
      {
        question: "How much does it cost to hire a car with a driver in Ibadan?",
        answer:
          `${RATES_TEXT} Use the price calculator on our home page for an instant estimate, or message us on WhatsApp for an exact quote.`,
      },
      {
        question: "Can I hire a car in Ibadan for a full day?",
        answer:
          "Yes. We offer full-day and multi-day car hire in Ibadan with a driver. Contact us for special rates on extended bookings.",
      },
      {
        question: "Do you pick up from the University of Ibadan and Bodija?",
        answer:
          "Yes. We pick up from anywhere in Ibadan, including UI, Bodija, Agodi GRA, Jericho, Ring Road, Challenge, Akobo, Oluyole and Iwo Road.",
      },
      {
        question: "Can I book a car in Ibadan on the same day?",
        answer:
          "Often, yes. We recommend booking 24 hours ahead for the best choice of cars, but we regularly accommodate same-day requests. Call or WhatsApp +234 816 588 4235.",
      },
      {
        question: "Can I rent a car in Ibadan without a driver?",
        answer:
          "We only offer car rental with a driver. Every car in Ibadan comes with a licensed, background-checked driver who knows the city, so you can relax, work or make calls on the way.",
      },
      {
        question: "Which cars can I rent in Ibadan?",
        answer:
          "You can book Toyota Corolla and Camry sedans, Toyota Prado SUVs, and minibuses or buses for groups. Tell us how many people are travelling and we suggest the right car. WhatsApp +234 816 588 4235 to book.",
      },
      {
        question: "Is your Ibadan car hire available 24 hours?",
        answer:
          "Yes. We take calls and WhatsApp bookings 24 hours a day, 7 days a week, so you can book a car and driver in Ibadan for early flights, late events or night trips to Lagos. Booking ahead gives you the best choice of cars.",
      },
      {
        question: "How do I book an Ibadan car hire service?",
        answer:
          "Send us a WhatsApp message or call +234 816 588 4235 with your pickup point in Ibadan, where you are going, the date and time, and how many people are travelling. We reply with the car, the driver and a clear quote, then confirm your booking.",
      },
    ],
    related: ["/ibadan-airport-transfer", "/lagos-to-ibadan-car-hire", "/chauffeur-service", "/wedding-car-hire"],
  },
  {
    kind: "service",
    path: "/lagos-airport-transfer",
    navLabel: "Lagos Airport Transfer",
    title: "Lagos Airport Transfer and Car Hire at MMIA | Safety Plus",
    description:
      "Lagos airport transfer and car hire with a driver at MMIA, Ikeja: rides to Lekki, VI, Ikoyi, Ibadan and Abeokuta. Flight tracking, 24/7. Call 0816 588 4235.",
    h1: "Lagos Airport Transfer and Car Hire at MMIA, Ikeja",
    eyebrow: "Murtala Muhammed International Airport, Ikeja",
    intro: [
      "Landing in Lagos and heading to Ibadan, Abeokuta or somewhere in Lagos? Safety Plus Car Hire picks you up at Murtala Muhammed International Airport (MMIA) in Ikeja, international or domestic terminal, and drives you straight to your door.",
      "We track your flight, so your driver is waiting even if you land early or late. Our vehicles are clean, air-conditioned and roomy enough for your luggage. We also handle drop-offs to MMIA from Ibadan and anywhere in Lagos, and we plan an early pickup time for your flight.",
      "Need more than a single ride? Our car hire at Lagos airport lets you keep the car and driver after pickup, by the hour or for the whole day, so you can check in at your hotel, go to a meeting on the island and still be dropped back at the airport. Send your flight number and plans on WhatsApp and we quote before you book.",
    ],
    image: "camry-black",
    imageAlt: "Black Toyota Camry for Lagos airport transfer and car hire at MMIA",
    serviceType: "Airport transfer",
    areaServed: ["Lagos", "Ikeja", "Ibadan", "Abeokuta", "Ogun State", "Oyo State"],
    highlights: [
      { title: "Flight tracking", text: "We monitor your flight and adjust the pickup time if it is delayed." },
      { title: "Meet and greet", text: "Your driver meets you at arrivals and helps with your luggage." },
      { title: "MMIA to Ibadan", text: "Direct transfers from Lagos airport to anywhere in Ibadan, 24/7." },
      { title: "Drop-offs too", text: "On-time rides to MMIA international and domestic terminals." },
    ],
    areasHeading: "Popular airport transfer routes",
    areas: [
      "MMIA to Ibadan", "MMIA to Abeokuta", "MMIA to Lekki", "MMIA to Victoria Island",
      "MMIA to Ikoyi", "MMIA to Ikeja GRA", "MMIA to Ajah", "Ibadan to MMIA",
      "MMIA to Ogbomoso", "MMIA to Osogbo", "MMIA to Ile-Ife",
    ],
    faqs: [
      {
        question: "How do I get from Lagos airport to Ibadan?",
        answer:
          "Book a private transfer with Safety Plus Car Hire. Your driver meets you at Murtala Muhammed International Airport (MMIA), Ikeja, and drives you directly to your address in Ibadan. The trip usually takes about 2 to 3 hours depending on traffic.",
      },
      {
        question: "Do you pick up from both the international and domestic terminals?",
        answer:
          "Yes. We pick up from the MMIA international terminal and the domestic terminals in Ikeja.",
      },
      {
        question: "What happens if my flight is delayed?",
        answer:
          "We monitor flight times, so your driver adjusts to your actual arrival time.",
      },
      {
        question: "Can you take me from Ibadan to Lagos airport for an early flight?",
        answer:
          "Yes. We run 24/7 and plan the departure time around your flight and expected traffic on the Lagos–Ibadan Expressway.",
      },
      {
        question: "How long is the drive from Lagos airport to Lekki or Victoria Island?",
        answer:
          "From MMIA to Victoria Island, Ikoyi or Lekki Phase 1 usually takes about 45 minutes to 2 hours, depending on the time of day and traffic. Your driver picks the fastest route on the day.",
      },
      {
        question: "Can I hire a car with a driver at Lagos airport for the whole day?",
        answer:
          "Yes. After your airport pickup you can keep the car and driver by the hour or for the full day for meetings, hotel check-in and errands around Lagos. Tell us your plans on WhatsApp and we quote before you book.",
      },
    ],
    related: ["/lagos-to-ibadan-car-hire", "/ibadan-airport-transfer", "/car-hire-lagos", "/corporate-car-hire"],
  },
  {
    kind: "service",
    path: "/ibadan-airport-transfer",
    navLabel: "Ibadan Airport Transfer",
    title: "Ibadan Airport Transfer | Pickup & Drop-off 24/7 | Safety Plus",
    description:
      "Ibadan Airport (IBA) pickups and drop-offs to anywhere in Ibadan and Oyo State. Clean cars, professional drivers, 24/7. Call 0816 588 4235.",
    h1: "Ibadan Airport Transfers, Pickup and Drop-off",
    eyebrow: "Ibadan Airport (IBA), Alakia",
    intro: [
      "Safety Plus Car Hire provides reliable transfers to and from Ibadan Airport in Alakia. We pick you up at arrivals and take you anywhere in Ibadan, from Bodija and Jericho to Oluyole, Akobo and the University of Ibadan.",
      "Need to catch a flight? We plan the pickup around your flight, with room for your luggage and a driver who knows the fastest route across the city.",
    ],
    image: "prado-blue",
    imageAlt: "Toyota Prado SUV for Ibadan Airport transfers",
    serviceType: "Airport transfer",
    areaServed: ["Ibadan", "Oyo State"],
    highlights: [
      { title: "On-time pickups", text: "Your driver is at arrivals when you land, even if the flight changes." },
      { title: "Anywhere in Ibadan", text: "Door-to-door to hotels, homes, offices and campuses across the city." },
      { title: "Onward travel", text: "Continue to Ogbomoso, Oyo, Osogbo, Ile-Ife or Lagos in the same car." },
      { title: "Available 24/7", text: "Early morning and late night flights are no problem." },
    ],
    areasHeading: "Areas we cover from Ibadan Airport",
    areas: IBADAN_AREAS,
    faqs: [
      {
        question: "Do you offer pickups from Ibadan Airport?",
        answer:
          "Yes. We pick up from Ibadan Airport (IBA) in Alakia and drop you anywhere in Ibadan or nearby cities.",
      },
      {
        question: "How early should I book an Ibadan airport transfer?",
        answer:
          "We recommend booking at least 24 hours ahead, but we often accommodate same-day bookings. Call or WhatsApp +234 816 588 4235.",
      },
      {
        question: "Can I go from Ibadan Airport straight to Lagos?",
        answer:
          "Yes. We offer direct transfers from Ibadan to Lagos, including Lagos airport (MMIA).",
      },
    ],
    related: ["/car-hire-ibadan", "/lagos-airport-transfer", "/chauffeur-service", "/lagos-to-ibadan-car-hire"],
  },
  {
    kind: "service",
    path: "/lagos-to-ibadan-car-hire",
    navLabel: "Lagos to Ibadan Trips",
    title: "Lagos to Ibadan Car Hire | Private Car With Driver | Safety Plus",
    description:
      "Private car hire between Lagos and Ibadan, one-way or return. Door-to-door pickup, professional driver, clean air-conditioned car, 24/7.",
    h1: "Lagos to Ibadan Car Hire, Door to Door",
    eyebrow: "Lagos ⇄ Ibadan",
    intro: [
      "Skip the crowded parks and travel between Lagos and Ibadan in a private, air-conditioned car with your own professional driver. We pick you up from your home, hotel, office or the airport and drop you exactly where you need to be.",
      "The journey on the Lagos–Ibadan Expressway is about 130 km and usually takes 2 to 3 hours depending on traffic. Choose a one-way trip or a return trip with the car waiting for you.",
    ],
    image: "prado-side",
    imageAlt: "Toyota Prado for Lagos to Ibadan trips",
    serviceType: "Intercity car hire",
    areaServed: ["Lagos", "Ibadan", "Lagos State", "Oyo State", "Ogun State"],
    highlights: [
      { title: "Door-to-door", text: "Pickup and drop-off at your exact address, not a motor park." },
      { title: "One-way or return", text: "Same-day return trips and multi-day bookings available." },
      { title: "Safe and comfortable", text: "Well-maintained cars and drivers trained in safe highway driving." },
      { title: "Groups welcome", text: "Minibuses and buses for families, staff and event guests." },
    ],
    areasHeading: "Routes we drive",
    areas: [
      "Lagos to Ibadan", "Ibadan to Lagos", "Lekki to Ibadan", "Ikeja to Ibadan",
      "Victoria Island to Ibadan", "Lagos airport (MMIA) to Ibadan", "Ibadan to Lagos airport",
      "Lagos to Abeokuta", "Ibadan to Abeokuta", "Lagos to Ogbomoso", "Lagos to Osogbo",
    ],
    faqs: [
      {
        question: "How long does it take to drive from Lagos to Ibadan?",
        answer:
          "Lagos to Ibadan is about 130 km on the Lagos–Ibadan Expressway and usually takes 2 to 3 hours, depending on where you start in Lagos and the traffic.",
      },
      {
        question: "How much is a private car from Lagos to Ibadan?",
        answer:
          `Lagos and Ibadan are in different states, so this trip has its own price. Send your pickup and drop-off addresses on WhatsApp and tell us if you need a return trip. We confirm the full price before you book. ${PRICE_COVERS}`,
      },
      {
        question: "Can the driver wait and bring me back the same day?",
        answer:
          "Yes. Book a return trip and the driver waits for you, or we can schedule your return for another day.",
      },
      {
        question: "What is the best time to travel from Lagos to Ibadan?",
        answer:
          "Early morning, before 7am, or after the evening rush is usually the quickest. Friday evenings and Sunday afternoons are the busiest on the expressway. Tell us when you need to arrive and we plan the pickup time around it.",
      },
      {
        question: "Which road do you take from Lagos to Ibadan?",
        answer:
          "We use the Lagos–Ibadan Expressway through Berger, Mowe, Ibafo and Sagamu interchange, then on to Ibadan via Ojoo or Toll Gate. If there is heavy traffic or road work, the driver picks the best route on the day.",
      },
      {
        question: "Can you take me from Lagos airport straight to Ibadan?",
        answer:
          "Yes. Your driver meets you at Murtala Muhammed International Airport (MMIA), Ikeja, and drives you straight to your address in Ibadan. Send your flight number on WhatsApp when you book.",
      },
      {
        question: "Do you also drive from Ibadan to Lagos?",
        answer:
          "Yes. We pick up anywhere in Ibadan, including Bodija, Jericho, Ring Road and UI, and drop you anywhere in Lagos, including MMIA airport, Ikeja, Lekki and Victoria Island.",
      },
    ],
    related: ["/lagos-airport-transfer", "/car-hire-lagos", "/car-hire-ibadan", "/interstate-car-hire-nigeria"],
  },
  {
    kind: "service",
    path: "/chauffeur-service",
    navLabel: "Chauffeur Service",
    title: "Chauffeur Hire and Service in Ibadan & Lagos | Safety Plus",
    description:
      "Chauffeur hire in Ibadan and Lagos by the hour, day or week. Background-checked chauffeurs, clean cars, 24/7. WhatsApp or call 0816 588 4235 to book.",
    h1: "Chauffeur Hire and Chauffeur Service in Ibadan and Lagos",
    eyebrow: "Chauffeur-driven cars",
    intro: [
      "Sit back while a professional chauffeur handles the driving. Safety Plus Car Hire provides chauffeur-driven sedans and SUVs in Ibadan and Lagos for executives, visiting guests, families and anyone who wants a calm, safe ride.",
      "Every chauffeur is licensed, background-checked and trained in safe driving and customer service. Book by the hour, by the day or for a longer engagement.",
      "Chauffeur hire with us is simple: tell us where and when on WhatsApp, and we send a car and driver to your home, hotel, office or the airport. We take bookings 24 hours a day, including early flights and late events.",
    ],
    image: "interior",
    imageAlt: "Black Toyota Prado for chauffeur service",
    serviceType: "Chauffeur service",
    areaServed: ["Ibadan", "Lagos", "Oyo State", "Lagos State"],
    highlights: [
      { title: "Vetted chauffeurs", text: "Licensed, background-checked and courteous." },
      { title: "Executive vehicles", text: "Toyota Camry sedans and Toyota Prado SUVs." },
      { title: "Flexible bookings", text: "Hourly, full-day and multi-day chauffeur hire." },
      { title: "Discreet and punctual", text: "We plan each pickup around your schedule." },
    ],
    areasHeading: "Where our chauffeurs drive",
    areas: ["Ibadan", "Lagos", "Abeokuta", "Ogbomoso", "Osogbo", "Ile-Ife", "Ilorin", "Akure", "Abuja"],
    faqs: [
      {
        question: "What is the difference between car hire and a chauffeur service?",
        answer:
          "With our chauffeur service, a professional driver comes with the car and stays with you for the booking, so you never have to drive or park. All Safety Plus bookings can include a driver.",
      },
      {
        question: "Can I book a chauffeur for several days?",
        answer:
          "Yes. We offer multi-day chauffeur hire in Ibadan, Lagos and for trips across Nigeria. Contact us for extended booking rates.",
      },
      {
        question: "How much does chauffeur hire cost?",
        answer:
          `${RATES_TEXT} Message us on WhatsApp with your dates and route for an exact quote.`,
      },
      {
        question: "Can I hire a chauffeur at any time of day?",
        answer:
          "Yes. We take chauffeur bookings 24 hours a day, 7 days a week, including early airport runs and late events. Same-day bookings are often possible, subject to availability. Call or WhatsApp +234 816 588 4235.",
      },
    ],
    related: ["/corporate-car-hire", "/car-hire-ibadan", "/car-hire-lagos", "/wedding-car-hire"],
  },
  {
    kind: "service",
    path: "/corporate-car-hire",
    navLabel: "Corporate Car Hire",
    title: "Corporate Car Hire in Ibadan & Lagos | Safety Plus",
    description:
      "Corporate car hire in Ibadan and Lagos for meetings, conferences, staff and visiting executives. Professional drivers and clear pricing.",
    h1: "Corporate Car Hire for Businesses in Ibadan and Lagos",
    eyebrow: "Business travel",
    intro: [
      "Safety Plus Car Hire looks after the ground transport for businesses, NGOs and event organisers in Ibadan and Lagos. We move executives to meetings, collect visitors from the airport, shuttle staff and support conferences with sedans, SUVs and buses.",
      "You get punctual, professional drivers, clean vehicles and transparent pricing, with one point of contact for every booking.",
    ],
    image: "prado-blue",
    imageAlt: "Executive SUV for corporate car hire",
    serviceType: "Corporate car hire",
    areaServed: ["Ibadan", "Lagos", "Oyo State", "Lagos State", "Nigeria"],
    highlights: [
      { title: "Airport pickups for visitors", text: "MMIA and Ibadan Airport meet-and-greet for your guests." },
      { title: "Conferences and events", text: "Multiple vehicles and buses coordinated for your event." },
      { title: "Staff transport", text: "Minibuses and buses for team movement and offsites." },
      { title: "Clear invoicing", text: "Transparent pricing agreed before the trip." },
    ],
    areasHeading: "Where we support businesses",
    areas: ["Ibadan", "Lagos", "Abeokuta", "Ogbomoso", "Osogbo", "Ile-Ife", "Ilorin", "Akure", "Abuja"],
    faqs: [
      {
        question: "Do you provide cars for conferences and corporate events?",
        answer:
          "Yes. We supply sedans, SUVs, minibuses and buses with drivers for conferences, retreats and corporate events in Ibadan, Lagos and other cities.",
      },
      {
        question: "Can you pick up our visiting staff from Lagos airport?",
        answer:
          "Yes. We meet visitors at Murtala Muhammed International Airport and take them to Lagos, Ibadan or other destinations.",
      },
    ],
    related: ["/chauffeur-service", "/lagos-airport-transfer", "/car-hire-lagos", "/car-hire-ibadan"],
  },
  {
    kind: "service",
    path: "/luxury-car-rental-lagos",
    navLabel: "Luxury Car Rental in Lagos",
    title: "Luxury Car Rental in Lagos, Nigeria With Driver | Safety Plus",
    description:
      "Luxury car rental in Lagos, Nigeria with a driver: Toyota Prado SUVs and Camry sedans for VIPs, airport pickups and weddings. WhatsApp or call 0816 588 4235.",
    h1: "Luxury Car Rental in Lagos, Nigeria, With a Professional Driver",
    eyebrow: "Executive cars in Lagos",
    intro: [
      "Need a car that looks the part? Safety Plus Car Hire offers luxury car rental in Lagos with a professional driver. We send a polished Toyota Prado SUV or Toyota Camry sedan for VIP guests, business visitors, weddings and special days.",
      "Every car is cleaned before each trip and comes with a well-presented, background-checked driver who knows Lagos traffic. We pick up across Ikoyi, Victoria Island, Lekki, Ikeja GRA and the rest of Lagos, and at MMIA airport.",
      "Our luxury car rental in Lagos suits a visiting executive with a day of meetings in Victoria Island, a family flying in for a wedding, a guest of honour at an event, or anyone who wants a quiet, comfortable ride across the city. You can book for a full day or for several days.",
      "Tell us the occasion, pickup point and times on WhatsApp and we send a clear quote before you book.",
    ],
    image: "prado-black",
    imageAlt: "Black Toyota Prado SUV for luxury car rental in Lagos, Nigeria",
    serviceType: "Luxury car rental with driver",
    areaServed: ["Lagos", "Lagos State"],
    highlights: [
      { title: "Prado SUVs and Camry sedans", text: "Executive cars, cleaned and checked before every booking." },
      { title: "Well-presented drivers", text: "Courteous, background-checked drivers who know Lagos." },
      { title: "VIP and airport pickups", text: "Meet-and-greet at MMIA for guests and business visitors." },
      { title: "Weddings and events", text: "A smart car for the couple, family or guest of honour." },
    ],
    areasHeading: "Where we pick up in Lagos",
    areas: LAGOS_AREAS,
    faqs: [
      {
        question: "What luxury cars can I rent in Lagos?",
        answer:
          "We offer the Toyota Prado SUV and the Toyota Camry sedan for executive and luxury trips in Lagos. Both come with a professional driver.",
      },
      {
        question: "Can I rent a luxury car in Lagos without a driver?",
        answer:
          "No. Every Safety Plus booking comes with a driver, so you can relax, work or get ready for your event on the way.",
      },
      {
        question: "Can I book a luxury car for a wedding in Lagos?",
        answer:
          "Yes. Book early and tell us the date, venues and timings. We can add minibuses or buses for guests if you need them.",
      },
      {
        question: "How much is luxury car rental in Lagos?",
        answer:
          `${RATES_TEXT} Send your dates and stops on WhatsApp and we confirm the full price before you book.`,
      },
      {
        question: "Can a luxury car pick up my guest from Lagos airport?",
        answer:
          "Yes. We meet VIP guests and business visitors at Murtala Muhammed International Airport (MMIA), Ikeja, and drive them to their hotel, office or event anywhere in Lagos, or on to Ibadan. Send the flight number when you book.",
      },
      {
        question: "Can I rent a luxury car in Lagos for a full day or several days?",
        answer:
          "Yes. Keep the car and driver for a few hours, a full day of meetings, or for several days while you are in Lagos. Tell us the dates and rough plan and we quote for the whole booking.",
      },
      {
        question: "How do I book luxury car rental in Lagos?",
        answer:
          "Call +234 816 588 4235 or send a WhatsApp message with your pickup point, date, times and the occasion. We confirm quickly and send a clear quote first.",
      },
    ],
    related: ["/car-hire-lagos", "/lagos-airport-transfer", "/wedding-car-hire", "/chauffeur-service"],
  },
  {
    kind: "service",
    path: "/wedding-car-hire",
    navLabel: "Wedding & Event Cars",
    title: "Wedding Car Rental in Lagos & Ibadan | Safety Plus",
    description:
      "Wedding car rental in Lagos and Ibadan with a driver: clean Prado and Camry cars for the couple, buses for guests. WhatsApp or call 0816 588 4235.",
    h1: "Wedding Car Rental and Event Car Hire in Lagos and Ibadan",
    eyebrow: "Weddings, parties and special occasions",
    intro: [
      "Make your big day run smoothly. Safety Plus Car Hire provides clean, elegant cars for the couple and family, plus minibuses and buses for guests, at weddings, engagements, owambe parties, birthdays, burials and other family events in Ibadan and Lagos.",
      "Our drivers are punctual and well presented, and we plan the timings for the church, mosque, venue and reception with you.",
      "For wedding car rental in Lagos we cover venues on the island and the mainland, including Lekki, Victoria Island, Ikoyi, Ikeja GRA and Surulere. Guests flying in can be picked up at Lagos airport and taken to their hotel, then to the ceremony. Send your date, venues and programme on WhatsApp and we will reply with the cars available and a quote.",
    ],
    image: "prado-black",
    imageAlt: "Black Toyota Prado for wedding car rental in Lagos and Ibadan",
    serviceType: "Wedding and event car hire",
    areaServed: ["Ibadan", "Lagos", "Oyo State", "Lagos State"],
    highlights: [
      { title: "Cars for the couple", text: "Clean, polished SUVs and sedans for the bride, groom and family." },
      { title: "Guest transport", text: "Minibuses and buses to move guests between venues." },
      { title: "Punctual drivers", text: "Well-presented drivers who keep to your programme." },
      { title: "Out-of-town events", text: "Travel to family events across the South-West." },
    ],
    areasHeading: "Where we serve events",
    areas: ["Lagos", "Lekki", "Victoria Island", "Ikoyi", "Ikeja", "Ibadan", "Abeokuta", "Ogbomoso", "Oyo", "Osogbo", "Ile-Ife", "Ijebu-Ode"],
    faqs: [
      {
        question: "Do you offer wedding car rental in Lagos?",
        answer:
          "Yes. We provide wedding car rental in Lagos with a driver: a clean Toyota Prado or Camry for the couple, and minibuses or buses for family and guests. We cover venues across Ikeja, Lekki, Victoria Island, Ikoyi and the mainland. Send the date, venues and timings on WhatsApp for a quote.",
      },
      {
        question: "Can I hire several cars for a wedding?",
        answer:
          "Yes. We can supply multiple cars and buses for one event. Book early so we can reserve the vehicles you need.",
      },
      {
        question: "Do you provide buses for wedding guests?",
        answer:
          "Yes. We have minibuses (7 to 14 passengers) and buses for moving guests between the ceremony and reception.",
      },
      {
        question: "How early should I book a wedding car in Lagos?",
        answer:
          "Book as soon as your date and venues are fixed. Weekends in December and Easter are busy in Lagos, so a few weeks ahead is best if you need several cars or buses. Last-minute requests are welcome too: message us on WhatsApp and we will tell you what is free.",
      },
      {
        question: "Can the car and driver stay with us for the whole day?",
        answer:
          "Yes. You can hire the car and driver for the full day, so they wait at the venue and take the couple or family to the reception and home afterwards. Tell us the programme when you book.",
      },
    ],
    related: ["/car-hire-ibadan", "/car-hire-lagos", "/chauffeur-service", "/interstate-car-hire-nigeria"],
  },
  {
    kind: "service",
    path: "/interstate-car-hire-nigeria",
    navLabel: "Interstate Trips",
    title: "Interstate Car Hire in Nigeria from Ibadan & Lagos | Safety Plus",
    description:
      "Interstate car hire from Ibadan and Lagos to Abeokuta, Osogbo, Ile-Ife, Ilorin, Akure, Benin, Abuja and more. Professional drivers, 24/7.",
    h1: "Interstate Car Hire Across Nigeria",
    eyebrow: "Long-distance trips from Ibadan and Lagos",
    intro: [
      "Travel between cities in a private car with a professional driver. Safety Plus Car Hire runs long-distance trips from Ibadan and Lagos to cities across the South-West and beyond, including Abeokuta, Ogbomoso, Osogbo, Ile-Ife, Ilorin, Akure, Benin City and Abuja.",
      "Our drivers are experienced on Nigerian highways and our vehicles are maintained for long journeys, so you can rest on the way.",
    ],
    image: "bus",
    imageAlt: "Executive bus for interstate trips in Nigeria",
    serviceType: "Interstate car hire",
    areaServed: ["Nigeria", "Oyo State", "Lagos State", "Ogun State", "Osun State", "Kwara State", "Ondo State", "Ekiti State", "Federal Capital Territory"],
    highlights: [
      { title: "Highway-experienced drivers", text: "Trained in safe long-distance driving." },
      { title: "Maintained vehicles", text: "Inspected before every long trip." },
      { title: "One-way or return", text: "Drop-off only, or keep the car and driver for your stay." },
      { title: "Groups and families", text: "SUVs, minibuses and buses for larger parties." },
    ],
    areasHeading: "Destinations we travel to",
    areas: INTERSTATE_DESTINATIONS,
    faqs: [
      {
        question: "Which cities do you travel to from Ibadan?",
        answer:
          "We travel from Ibadan to Lagos, Abeokuta, Ogbomoso, Oyo, Osogbo, Ile-Ife, Ilesa, Ilorin, Akure, Ado-Ekiti, Benin City, Abuja and other cities. Contact us to confirm your route.",
      },
      {
        question: "Can the car stay with me for several days on an interstate trip?",
        answer:
          "Yes. You can keep the car and driver for the length of your trip. Ask us about multi-day rates.",
      },
    ],
    related: ["/lagos-to-ibadan-car-hire", "/car-hire-ibadan", "/car-hire-lagos", "/corporate-car-hire"],
  },
  {
    kind: "city",
    path: "/car-hire-abeokuta",
    navLabel: "Car Hire in Abeokuta",
    title: "Car Hire and Car Rental in Abeokuta, Ogun State | Safety Plus",
    description:
      "Car hire in Abeokuta with a driver: Kuto, Oke-Ilewo, Ibara, Adatan and FUNAAB. Trips to Lagos, Ibadan and MMIA airport. WhatsApp or call 0816 588 4235.",
    h1: "Car Hire and Car Rental in Abeokuta, With a Driver",
    eyebrow: "Abeokuta, Ogun State",
    intro: [
      "Safety Plus Car Hire serves Abeokuta and the rest of Ogun State. Hire a clean, air-conditioned car with a courteous, background-checked driver for errands, meetings, events or a full day around the city.",
      "Abeokuta sits between Lagos and Ibadan, so many customers use us for Abeokuta to Lagos trips, Lagos airport (MMIA) pickups and drop-offs, and Abeokuta to Ibadan journeys. We are available 24 hours a day, 7 days a week.",
      "Looking for car hire in Abeokuta? Every car comes with a driver who knows the city, so you do not have to worry about parking, fuel stops or finding your way. Send your pickup point, date and how long you need the car on WhatsApp, and we confirm the car and price before you book.",
    ],
    image: "camry",
    imageAlt: "Toyota Camry for car hire in Abeokuta",
    serviceType: "Car hire with driver",
    areaServed: ["Abeokuta", "Ogun State"],
    highlights: [
      { title: "Anywhere in Abeokuta", text: "Pickups from Kuto, Oke-Ilewo, Ibara, Adatan, Panseke, Lafenwa and more." },
      { title: "Abeokuta to Lagos", text: "Door-to-door trips to Lagos, including MMIA airport in Ikeja." },
      { title: "Abeokuta to Ibadan", text: "Private one-way or return trips between Abeokuta and Ibadan." },
      { title: "Events and occasions", text: "Cars and buses for weddings, burials and family events in Ogun State." },
    ],
    areasHeading: "Areas we cover in Abeokuta and Ogun State",
    areas: [
      "Kuto", "Oke-Ilewo", "Ibara", "Ibara GRA", "Adatan", "Panseke", "Lafenwa", "Oke-Mosan",
      "Asero", "Obantoko", "Isale-Igbein", "Camp", "Sapon", "Ita-Eko", "FUNAAB (Alabata)",
      "Olumo Rock", "Sagamu", "Ijebu-Ode", "Ota", "Ifo",
    ],
    faqs: [
      {
        question: "Do you offer car hire in Abeokuta?",
        answer:
          "Yes. Safety Plus Car Hire provides car hire with a driver anywhere in Abeokuta, including Kuto, Oke-Ilewo, Ibara, Adatan and FUNAAB, and across Ogun State.",
      },
      {
        question: "Can I book a car from Abeokuta to Lagos airport?",
        answer:
          "Yes. We drive you from your address in Abeokuta to Murtala Muhammed International Airport (MMIA), Ikeja, and we pick up from MMIA to Abeokuta. We plan the departure time around your flight and the traffic.",
      },
      {
        question: "How much is car hire in Abeokuta?",
        answer:
          `${RATES_TEXT} Send your pickup point and dates on WhatsApp and we confirm the full price before you book.`,
      },
      {
        question: "Can I hire a car in Abeokuta for a few hours or a full day?",
        answer:
          "Yes. You can book a sedan with a driver by the hour for errands or meetings, or keep the car and driver for a full day or several days in Abeokuta.",
      },
      {
        question: "How do I book car hire in Abeokuta?",
        answer:
          "Call or WhatsApp +234 816 588 4235, or fill in the booking form on this page with your pickup point, destination, date and time. We confirm within minutes.",
      },
    ],
    related: ["/car-hire-lagos", "/car-hire-ibadan", "/lagos-airport-transfer", "/interstate-car-hire-nigeria"],
  },
  {
    kind: "city",
    path: "/car-hire-osogbo",
    navLabel: "Car Hire in Osogbo",
    title: "Car Hire and Car Rental in Osogbo, Osun State | Safety Plus",
    description:
      "Car hire in Osogbo with a driver: Oke-Fia, Old Garage, Ile-Ife, Ilesa and Ede. Trips to Ibadan, Lagos and MMIA airport. WhatsApp or call 0816 588 4235.",
    h1: "Car Hire and Car Rental in Osogbo, With a Driver",
    eyebrow: "Osogbo, Osun State",
    intro: [
      "Safety Plus Car Hire serves Osogbo and the main towns of Osun State, including Ile-Ife, Ilesa, Ede and Ikirun. Hire a clean, air-conditioned car with a professional driver by the hour, by the day or for a longer trip.",
      "We also run private trips between Osogbo and Ibadan, Lagos and other South-West cities, with pickups at your door. Our drivers are licensed, background-checked and experienced on the Ibadan–Osogbo road.",
      "Looking for car hire in Osogbo? Every car comes with a driver who knows Osogbo and the Osun towns, so you do not have to worry about parking, fuel stops or finding your way. Send your pickup point, date and how long you need the car on WhatsApp, and we confirm the car and price before you book.",
    ],
    image: "prado-blue",
    imageAlt: "Toyota Prado SUV for car hire in Osogbo",
    serviceType: "Car hire with driver",
    areaServed: ["Osogbo", "Osun State"],
    highlights: [
      { title: "Osogbo and Osun towns", text: "Osogbo, Ile-Ife, Ilesa, Ede, Ikirun, Iwo and Ikire." },
      { title: "Osogbo to Ibadan and Lagos", text: "Door-to-door intercity trips, one-way or return." },
      { title: "Airport runs", text: "Transfers to Ibadan Airport and Lagos airport (MMIA)." },
      { title: "Official and corporate travel", text: "Executive cars for government, business and NGO visits." },
    ],
    areasHeading: "Areas we cover in Osogbo and Osun State",
    areas: [
      "Oke-Fia", "Ota-Efun", "Alekuwodo", "Old Garage", "Oja-Oba", "Ogo-Oluwa", "Ayetoro",
      "Fakunle", "Igbona", "Oke-Baale", "Dada Estate", "Abere", "Ile-Ife", "Ilesa", "Ede",
      "Ikirun", "Iwo", "Ikire",
    ],
    faqs: [
      {
        question: "Do you offer car hire in Osogbo?",
        answer:
          "Yes. We provide car hire with a driver in Osogbo and across Osun State, including Ile-Ife, Ilesa, Ede and Ikirun.",
      },
      {
        question: "Can I hire a car from Osogbo to Lagos?",
        answer:
          "Yes. We run private one-way and return trips from Osogbo to Lagos, including Lagos airport (MMIA). Contact us for a quote.",
      },
      {
        question: "Can I keep the car and driver for several days in Osun State?",
        answer:
          "Yes. You can book the car and driver for several days. Ask us about multi-day rates.",
      },
      {
        question: "How much is car hire in Osogbo?",
        answer:
          `${RATES_TEXT} Send your pickup point and dates on WhatsApp and we confirm the full price before you book.`,
      },
      {
        question: "Can I hire a car in Osogbo for a few hours or a full day?",
        answer:
          "Yes. You can book a sedan with a driver by the hour for errands or meetings, or keep the car and driver for a full day or several days in Osogbo and Osun State.",
      },
    ],
    related: ["/car-hire-ibadan", "/car-hire-lagos", "/car-hire-ilorin", "/interstate-car-hire-nigeria"],
  },
  {
    kind: "city",
    path: "/car-hire-ilorin",
    navLabel: "Car Hire in Ilorin",
    title: "Car Hire and Car Rental in Ilorin, Kwara State | Safety Plus",
    description:
      "Car hire and car rental in Ilorin with a driver: GRA, Tanke, Fate, Unilorin and Ilorin airport. Trips to Ibadan and Lagos. WhatsApp or call 0816 588 4235.",
    h1: "Car Hire and Car Rental in Ilorin, With a Driver",
    eyebrow: "Ilorin, Kwara State",
    intro: [
      "Safety Plus Car Hire serves Ilorin and Kwara State. Hire a clean, air-conditioned car with a courteous driver for meetings, errands, events or travel, from a few hours to several days.",
      "We pick up and drop off at Ilorin International Airport, and we run private trips from Ilorin to Ibadan, Lagos, Osogbo and Abuja. Book by phone, WhatsApp or the form below.",
      "Looking for car rental in Ilorin? Every car comes with a driver who knows the city, so you do not have to worry about parking, fuel stops or finding your way. Send your pickup point, date and how long you need the car on WhatsApp, and we confirm the car and price before you book.",
    ],
    image: "prado-black",
    imageAlt: "Black Toyota Prado for car hire in Ilorin",
    serviceType: "Car hire with driver",
    areaServed: ["Ilorin", "Kwara State"],
    highlights: [
      { title: "Anywhere in Ilorin", text: "GRA, Tanke, Fate, Taiwo, Adewole, Gaa-Akanbi and more." },
      { title: "Ilorin airport transfers", text: "Pickups and drop-offs at Ilorin International Airport." },
      { title: "Intercity trips", text: "Ilorin to Ibadan, Lagos, Osogbo, Abuja and other cities." },
      { title: "Students and families", text: "Safe rides to and from the University of Ilorin and other campuses." },
    ],
    areasHeading: "Areas we cover in Ilorin and Kwara State",
    areas: [
      "GRA", "Tanke", "Fate", "Taiwo", "Challenge", "Adewole", "Gaa-Akanbi", "Sango",
      "Post Office", "Offa Garage", "Basin", "Pipeline", "Oja-Oba", "Airport Road",
      "University of Ilorin (Unilorin)", "Offa", "Omu-Aran",
    ],
    faqs: [
      {
        question: "Do you offer car hire in Ilorin?",
        answer:
          "Yes. Safety Plus Car Hire provides car hire with a driver anywhere in Ilorin and across Kwara State.",
      },
      {
        question: "Do you pick up from Ilorin International Airport?",
        answer:
          "Yes. We pick up and drop off at Ilorin International Airport, and we monitor your flight time.",
      },
      {
        question: "Can I book a car from Ilorin to Lagos or Ibadan?",
        answer:
          "Yes. We run private one-way and return trips from Ilorin to Ibadan and Lagos. Contact us for a quote.",
      },
      {
        question: "How much is car rental in Ilorin?",
        answer:
          `${RATES_TEXT} Send your pickup point and dates on WhatsApp and we confirm the full price before you book.`,
      },
      {
        question: "Can I hire a car in Ilorin for a few hours or a full day?",
        answer:
          "Yes. You can book a sedan with a driver by the hour for errands or meetings, or keep the car and driver for a full day or several days in Ilorin.",
      },
    ],
    related: ["/car-hire-ibadan", "/car-hire-osogbo", "/car-hire-lagos", "/interstate-car-hire-nigeria"],
  },
  {
    kind: "city",
    path: "/car-hire-akure",
    navLabel: "Car Hire in Akure",
    title: "Car Hire and Car Rental in Akure, Ondo State | Safety Plus",
    description:
      "Car hire and car rental in Akure with a driver: Alagbaka, Oba-Ile, Ijapo, FUTA and Akure airport. Trips to Ibadan and Lagos. WhatsApp or call 0816 588 4235.",
    h1: "Car Hire and Car Rental in Akure, With a Driver",
    eyebrow: "Akure, Ondo State",
    intro: [
      "Safety Plus Car Hire serves Akure and Ondo State. Hire a clean, air-conditioned car with a professional driver for business, family events, errands or a full day around the city.",
      "We pick up and drop off at Akure Airport, and we run private trips from Akure to Ibadan, Lagos, Ado-Ekiti, Osogbo and other cities. Our drivers are licensed, background-checked and experienced on long routes.",
      "Looking for car rental in Akure? Every car comes with a driver who knows the city, so you do not have to worry about parking, fuel stops or finding your way. Send your pickup point, date and how long you need the car on WhatsApp, and we confirm the car and price before you book.",
    ],
    image: "prado-side",
    imageAlt: "Toyota Prado for car hire in Akure",
    serviceType: "Car hire with driver",
    areaServed: ["Akure", "Ondo State"],
    highlights: [
      { title: "Anywhere in Akure", text: "Alagbaka, Oba-Ile, Ijapo Estate, Oke-Aro, Oyemekun and more." },
      { title: "Akure Airport transfers", text: "Pickups and drop-offs at Akure Airport." },
      { title: "Akure to Lagos and Ibadan", text: "Door-to-door intercity trips, one-way or return." },
      { title: "Ondo State towns", text: "Trips to Ondo, Owo, Ikare and other towns." },
    ],
    areasHeading: "Areas we cover in Akure and Ondo State",
    areas: [
      "Alagbaka", "Oba-Ile", "Ijapo Estate", "Oke-Aro", "Oyemekun", "Arakale", "Oja-Oba",
      "Isikan", "Shagari Village", "Ilesa Garage", "FUTA", "Akure Airport", "Ondo", "Owo",
      "Ikare", "Idanre",
    ],
    faqs: [
      {
        question: "Do you offer car hire in Akure?",
        answer:
          "Yes. We provide car hire with a driver anywhere in Akure and across Ondo State.",
      },
      {
        question: "Can I book a car from Akure to Lagos?",
        answer:
          "Yes. We run private one-way and return trips from Akure to Lagos and Ibadan, with pickup at your door. Contact us for a quote.",
      },
      {
        question: "Do you pick up from Akure Airport?",
        answer:
          "Yes. We pick up and drop off at Akure Airport. Send us your flight details when you book.",
      },
      {
        question: "How much is car rental in Akure?",
        answer:
          `${RATES_TEXT} Send your pickup point and dates on WhatsApp and we confirm the full price before you book.`,
      },
      {
        question: "Can I hire a car in Akure for a few hours or a full day?",
        answer:
          "Yes. You can book a sedan with a driver by the hour for errands or meetings, or keep the car and driver for a full day or several days in Akure.",
      },
    ],
    related: ["/car-hire-ekiti", "/car-hire-ibadan", "/car-hire-lagos", "/interstate-car-hire-nigeria"],
  },
  {
    kind: "city",
    path: "/car-hire-ekiti",
    navLabel: "Car Hire in Ekiti",
    title: "Car Hire and Car Rental in Ado-Ekiti, Ekiti State | Safety Plus",
    description:
      "Car hire in Ado-Ekiti with a driver: Ikere, Ijero, Oye, Ikole and EKSU. Trips to Akure, Ibadan and Lagos. WhatsApp or call 0816 588 4235.",
    h1: "Car Hire and Car Rental in Ado-Ekiti, With a Driver",
    eyebrow: "Ado-Ekiti, Ekiti State",
    intro: [
      "Safety Plus Car Hire serves Ado-Ekiti and the towns of Ekiti State. Hire a clean, air-conditioned car with a professional driver for visits home, family events, business or travel.",
      "We run private trips from Ekiti to Akure, Osogbo, Ibadan and Lagos, including Lagos airport (MMIA). Book by the hour, by the day or for several days.",
      "Looking for car hire in Ekiti? Every car comes with a driver who knows Ado-Ekiti and the Ekiti towns, so you do not have to worry about parking, fuel stops or finding your way. Send your pickup point, date and how long you need the car on WhatsApp, and we confirm the car and price before you book.",
    ],
    image: "camry-black",
    imageAlt: "Black Toyota Camry for car hire in Ado-Ekiti",
    serviceType: "Car hire with driver",
    areaServed: ["Ado-Ekiti", "Ekiti State"],
    highlights: [
      { title: "Ado-Ekiti and Ekiti towns", text: "Ado-Ekiti, Ikere, Ijero, Ido, Efon, Ikole, Oye and Ise." },
      { title: "Visits home and events", text: "Cars and buses for weddings, burials and festivals." },
      { title: "Ekiti to Lagos and Ibadan", text: "Door-to-door intercity trips, one-way or return." },
      { title: "Campus runs", text: "Safe rides for EKSU and FUOYE students and parents." },
    ],
    areasHeading: "Areas we cover in Ekiti State",
    areas: [
      "Ado-Ekiti", "Ajilosun", "Oke-Ila", "Adebayo", "Fajuyi", "Okesa", "Basiri", "Oke-Bola",
      "Odo-Ado", "EKSU", "Ikere-Ekiti", "Ijero-Ekiti", "Ido-Ekiti", "Efon-Alaaye", "Ikole-Ekiti",
      "Oye-Ekiti (FUOYE)", "Ise-Ekiti", "Iyin-Ekiti",
    ],
    faqs: [
      {
        question: "Do you offer car hire in Ado-Ekiti?",
        answer:
          "Yes. Safety Plus Car Hire provides car hire with a driver in Ado-Ekiti and other towns in Ekiti State.",
      },
      {
        question: "Can I hire a car from Lagos or Ibadan to Ekiti?",
        answer:
          "Yes. We run private trips from Lagos and Ibadan to Ado-Ekiti and other Ekiti towns, one-way or return. Contact us for a quote.",
      },
      {
        question: "Do you provide cars for events in Ekiti?",
        answer:
          "Yes. We supply cars, minibuses and buses with drivers for weddings, burials and other family events in Ekiti State.",
      },
      {
        question: "How much is car hire in Ado-Ekiti?",
        answer:
          `${RATES_TEXT} Send your pickup point and dates on WhatsApp and we confirm the full price before you book.`,
      },
      {
        question: "Can I hire a car in Ado-Ekiti for a few hours or a full day?",
        answer:
          "Yes. You can book a sedan with a driver by the hour for errands or meetings, or keep the car and driver for a full day or several days in Ado-Ekiti and Ekiti State.",
      },
    ],
    related: ["/car-hire-akure", "/car-hire-osogbo", "/car-hire-ibadan", "/interstate-car-hire-nigeria"],
  },
  {
    kind: "city",
    path: "/car-hire-abuja",
    navLabel: "Car Hire in Abuja",
    title: "Car Hire and Car Rental in Abuja With Driver | Safety Plus",
    description:
      "Car hire and car rental in Abuja with a driver: Wuse, Maitama, Garki, Asokoro, Gwarinpa and Abuja airport. WhatsApp or call 0816 588 4235.",
    h1: "Car Hire and Car Rental in Abuja, With a Driver",
    eyebrow: "Abuja, Federal Capital Territory",
    intro: [
      "Safety Plus Car Hire serves Abuja and the Federal Capital Territory (FCT). Hire a clean, air-conditioned car with a professional driver for meetings, airport trips, events or a full day around the city.",
      "Our Abuja office is in Wuse Zone 2. We pick up and drop off at Nnamdi Azikiwe International Airport, and we run private trips from Abuja to Ilorin, Ibadan, Lagos and other cities.",
      "Looking for car rental in Abuja? Every car comes with a driver, so you do not have to worry about parking, fuel stops or finding your way. Send your pickup point, date and how long you need the car on WhatsApp, and we confirm the car and price before you book.",
    ],
    image: "prado-black",
    imageAlt: "Black Toyota Prado for car hire in Abuja",
    serviceType: "Car hire with driver",
    areaServed: ["Abuja", "Federal Capital Territory"],
    highlights: [
      { title: "Anywhere in Abuja", text: "Wuse, Maitama, Garki, Asokoro, Jabi, Utako, Gwarinpa and more." },
      { title: "Abuja airport transfers", text: "Pickups and drop-offs at Nnamdi Azikiwe International Airport." },
      { title: "Meetings and official visits", text: "Keep the car and driver for the full day between offices and hotels." },
      { title: "Trips to other cities", text: "Abuja to Ilorin, Ibadan, Lagos and more, one-way or return." },
    ],
    areasHeading: "Areas we cover in Abuja and the FCT",
    areas: [
      "Wuse", "Wuse 2", "Maitama", "Asokoro", "Garki", "Central Business District", "Jabi", "Utako",
      "Gwarinpa", "Life Camp", "Katampe", "Kado", "Wuye", "Gudu", "Apo", "Lokogoma", "Lugbe", "Kubwa",
      "Nnamdi Azikiwe International Airport",
    ],
    faqs: [
      {
        question: "Do you offer car hire in Abuja?",
        answer:
          "Yes. Safety Plus Car Hire provides car hire with a driver in Abuja and across the Federal Capital Territory.",
      },
      {
        question: "Where is your Abuja office?",
        answer:
          `Our Abuja office is at ${officeAddress(OFFICES[2])}. Call or WhatsApp +234 816 588 4235 before you visit.`,
      },
      {
        question: "Do you pick up from Abuja airport?",
        answer:
          "Yes. We pick up and drop off at Nnamdi Azikiwe International Airport. Send us your flight details when you book.",
      },
      {
        question: "Can I book a car from Abuja to Lagos or Ibadan?",
        answer:
          "Yes. We run private one-way and return trips from Abuja to Ibadan and Lagos. These are long trips, so we plan rest stops with you. Contact us for a quote.",
      },
      {
        question: "How much is car rental in Abuja?",
        answer:
          `${RATES_TEXT} Send your pickup point and dates on WhatsApp and we confirm the full price before you book.`,
      },
    ],
    related: ["/car-hire-ilorin", "/car-hire-lagos", "/car-hire-ibadan", "/interstate-car-hire-nigeria"],
  },
];

export const CITY_PAGES = LANDING_PAGES.filter((page) => page.kind === "city");
export const SERVICE_PAGES = LANDING_PAGES.filter((page) => page.kind === "service");

export const findLandingPage = (path: string) =>
  LANDING_PAGES.find((page) => page.path === path);
