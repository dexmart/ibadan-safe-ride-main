import { HOURS_PER_DAY, naira, SEDAN_RATE, SITE } from "./site";

// The rules of a booking. They follow the Federal Competition and Consumer Protection
// Act 2018: section 120 (a customer can cancel for a fair fee), 127 (no one-sided rules),
// 128 (show the rules before the customer pays) and 129 (no escape from gross negligence).
// A harder rule is void, so it gives less protection. When a rule changes, change the date.
export const TERMS_PATH = "/terms";
export const TERMS_UPDATED = "2026-12-29";
export const TERMS_TITLE = `Terms of Service | ${SITE.name}`;
export const TERMS_DESCRIPTION =
  "The rules for a car hire booking with Safety Plus Car Hire: payment, cancellation, refunds, extra time, luggage, damage and our responsibility.";

export const TERMS_SUMMARY = [
  "You can cancel free of charge up to 2 hours before pickup.",
  "A later cancellation costs up to 20% of the first-day price. If you do not come, it is up to 50%.",
  "The price includes the driver and fuel. You pay the toll fees.",
  "Extra time, extra stops and a longer route cost more. We tell you the price first.",
  "Pay only to the account on our invoice, or to the person that we name in writing.",
  "Keep your valuables with you, and check the car before you leave it.",
  "You pay for damage that you or your passengers cause to the car.",
  "There is a limit on what we pay if something goes wrong. Read “Our responsibility” below.",
];

export const TERMS: { title: string; points: string[] }[] = [
  {
    title: "Your agreement with us",
    points: [
      `These terms are between you and ${SITE.name} (RC ${SITE.rcNumber}). “You” means the person who books, and each passenger in the car.`,
      "You accept these terms when you confirm a booking or pay for it, after we show them to you.",
      "If you book for other people, tell them these rules. You are responsible for payment of the booking.",
      "You must be 18 or older to book.",
      "If our written quote or invoice says something different from this page, the quote or invoice applies.",
      "WhatsApp messages and emails between us count as writing.",
    ],
  },
  {
    title: "Your booking and the price",
    points: [
      "A request is not a booking. The booking starts when we confirm the car, date and price in writing, and you pay the deposit on the invoice, if there is one.",
      "A quote is good for 7 days, unless it gives a different date. After we confirm, the price changes only if you change the trip.",
      "Every car comes with our driver. We do not offer self-drive.",
      `The quote gives the start and end time. If it does not, one day means up to ${HOURS_PER_DAY} hours from the agreed pickup time.`,
      "The price includes the driver and the fuel for the agreed trip. Toll fees are not included, and you pay the real cost.",
      "Our listed prices are for trips inside one state. A trip from one state to another has a different price, and the quote shows it.",
      "The quote says if parking, entry fees and the driver’s overnight stay are included. If they are not, you pay the real cost. We tell you before we spend it.",
      "Check the names, dates, times and addresses that we send you. Tell us immediately if something is wrong.",
    ],
  },
  {
    title: "Payment",
    points: [
      "Pay on the date in the invoice. If there is no date, pay the full price before the trip starts.",
      "A payment is complete when the money is in our account. A screenshot or a bank alert is not enough.",
      `If someone sends you a new account number, call us on ${SITE.phoneDisplay} before you pay. We are not responsible for money that you send to another person’s account.`,
      "If you do not pay on time, we can stop the service until you pay. You also pay our reasonable cost to collect the debt.",
      "Ask for a receipt for every payment.",
    ],
  },
  {
    title: "Changes, cancellation and refunds",
    points: [
      "You can cancel or change your booking free of charge up to 2 hours before the pickup time. We refund what you paid, and the deposit.",
      "If you cancel less than 2 hours before pickup, we can keep up to 20% of the first-day price.",
      "If you do not come, or you cancel after the pickup time, we can keep up to 50% of the first-day price.",
      "For a booking of some hours, the “first-day price” means the price of those hours.",
      "The fee covers our real loss, such as fuel and the driver’s time. We charge less if another customer takes the car.",
      "There is no cancellation fee if the person who needs the trip dies or is admitted to hospital. We can ask for proof.",
      "If you end a trip early because you changed your plan, we do not refund the time that you did not use on that day.",
      "If we cancel, we give you a new date or refund everything that you paid for the part that we did not do.",
      "We send a refund to the account that paid us, within 7 working days after we agree the amount.",
    ],
  },
  {
    title: "Pickup, waiting and extra time",
    points: [
      "Be ready at the agreed time and place, and keep your phone on.",
      "We wait 30 minutes free of charge. At an airport, we wait 60 minutes free of charge after the plane lands.",
      `After that, waiting time and extra hours cost ${naira(SEDAN_RATE.perHour)} per hour for a sedan. For an SUV or a bus, we agree the price with you first.`,
      "If we cannot reach you after the free time, the driver can leave. Then the rule for a customer who does not come applies.",
      "A new stop, a longer route or another city can cost more. We agree the price with you before we continue.",
      "Another booking or the driver’s need to rest can stop us from giving extra time.",
      "Traffic, checks and bad roads can cause delay. Allow enough time, most of all for a flight, and choose an early pickup.",
    ],
  },
  {
    title: "Safety and behaviour in the car",
    points: [
      "Only our driver drives the car. The driver follows the traffic law and decides if a road or a stop is safe.",
      "Do not ask the driver to speed, drive on the wrong side, or break another law.",
      "Wear your seat belt. We do not carry more passengers than the car has seats.",
      "A parent or guardian is responsible for a child in the car. Tell us early if you need a child seat, because we do not always have one.",
      "Do not carry illegal drugs, stolen goods, weapons, explosives or other dangerous or illegal things.",
      "Do not smoke in the car. Ask us before you bring an animal or decorate the car.",
      "The driver can stop the trip if a person is violent, abusive, a danger to others, or breaks the law. We then do not refund that day.",
      "On a long trip, the driver stops for rest and food. Allow time for these breaks.",
      "If you are not happy with a driver, call us immediately so we can help during the trip.",
    ],
  },
  {
    title: "Luggage and personal things",
    points: [
      "Tell us how many bags you have before we choose the car. If the bags do not fit safely, you may need a bigger car at its normal price.",
      "Keep money, phones, laptops, documents and jewellery with you.",
      "Check the car before you leave. We are not responsible for things that you leave in the car, unless we lose or damage them through our fault.",
      "Tell us quickly if you forget something. We will look for it. You pay the delivery cost.",
    ],
  },
  {
    title: "Damage to the car",
    points: [
      "You pay the reasonable cost of repair or special cleaning when you or your passengers cause damage or a serious mess.",
      "We show you photos and the cost before we ask you to pay.",
      "You do not pay for normal wear, a mechanical fault, or an accident that you did not cause.",
      "You pay a fine or a charge that happens because of something you or your passengers did.",
    ],
  },
  {
    title: "Breakdown, accident or a change of car",
    points: [
      "If the car has a fault, we repair it or send another car as soon as we can. If we cannot, we refund the part of the trip that we did not do.",
      "We can send a different car of the same type or better, at the same price. If only a lower type is free, you can accept a lower price or cancel for a full refund.",
      "After an accident, stay safe first. Then help us with a true report for the police and the insurance company.",
      "Colours and pictures on this website are examples. The car that comes can look different.",
    ],
  },
  {
    title: "Things that we cannot control",
    points: [
      "Some things are outside our control, such as floods, strikes, protests, closed roads, fuel shortage, crime, government orders and delayed flights.",
      "We are not responsible for a delay or a cancelled trip that such a thing causes, if we took reasonable care.",
      "We tell you as soon as we can. You can choose a new date, or a refund for the part that we did not do. We can keep only costs that we already paid for your trip and can prove.",
      "The driver can stop, wait or change the route if a place is not safe.",
    ],
  },
];

export const RESPONSIBILITY = [
  "We do our work with reasonable care. We are responsible for loss that we cause when we do not.",
  "We do not pay for a missed flight, a missed event, lost business or other indirect loss.",
  "We do not pay for loss that you cause, or that another person outside our control causes.",
  "The most that we pay for one booking is the price of that booking.",
];
export const RESPONSIBILITY_LIMITS =
  "These limits do not apply to death or injury that we cause, to our gross negligence (very serious carelessness), to fraud, or to a right that the law does not let us limit.";

export const FCCPC = {
  name: "Federal Competition and Consumer Protection Commission (FCCPC)",
  url: "https://fccpc.gov.ng",
  email: "contact@fccpc.gov.ng",
};
