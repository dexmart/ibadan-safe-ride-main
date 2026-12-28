import { SITE } from "./site";

// The privacy page follows section 27 of the Nigeria Data Protection Act 2023 and
// Article 27 of the NDPC directive (GAID 2025). Keep it true: if the site starts to use
// analytics, a pixel, or a new service that gets customer data, change this page first.
export const PRIVACY_PATH = "/privacy";
export const PRIVACY_UPDATED = "2026-12-28";

export const PRIVACY_USES = [
  {
    title: "When you ask for a price or book a car",
    data: "Your name, phone number, pickup place, destination, date, time and car. Also anything else that you tell us, such as your flight or luggage.",
    why: "To give you a price, plan your trip, send the driver and contact you about the trip.",
    basis: "You ask us for a service, and we need these details to agree and complete it (contract).",
    time: "Up to 12 months after your trip or your last message.",
  },
  {
    title: "When we make an invoice or a receipt",
    data: "Your name, phone number, trip, amount, payment date and payment method.",
    why: "To ask for payment, prove your payment and keep our accounts.",
    basis: "Our contract with you, and our legal duty to keep business and tax records.",
    time: "Up to 6 years after the payment.",
  },
  {
    title: "When you open this website",
    data: "Technical data, such as your internet (IP) address, your browser type and the page that you open.",
    why: "To show the website and keep it safe.",
    basis: "Our legitimate interest in a website that works and is safe.",
    time: "For a short time, as set by our hosting company. We do not use it to find out who you are.",
  },
];

export const PRIVACY_SHARING = [
  ["Your driver", "gets your name, phone number and trip details, to pick you up."],
  ["WhatsApp (Meta)", "carries the messages between you and us. WhatsApp also has its own privacy policy."],
  ["Google", "gives us our email service and the fonts on this website. Your browser asks Google for the fonts, so Google gets your IP address."],
  ["Vercel and Neon", "host our website and our private database of invoices and receipts."],
  ["Banks and payment companies", "process your payment."],
  ["The police, a court or a government office", "gets data only when the law tells us to give it."],
];

export const PRIVACY_RIGHTS = [
  "Ask if we have data about you, and get a copy of it.",
  "Ask us to correct data that is wrong or old.",
  "Ask us to delete your data.",
  "Ask us to limit how we use your data, or object to our use of it.",
  "Ask for your data in a common electronic format, so you can give it to another company.",
  "Take back a permission that you gave us, at any time.",
  "Tell us to stop sending you offers, at any time.",
];

export const NDPC = {
  name: "Nigeria Data Protection Commission (NDPC)",
  url: "https://ndpc.gov.ng",
  email: "info@ndpc.gov.ng",
  phone: "+2349160615551",
  phoneDisplay: "+234 916 061 5551",
};

export const PRIVACY_TITLE = `Privacy Policy | ${SITE.name}`;
export const PRIVACY_DESCRIPTION =
  "How Safety Plus Car Hire uses your personal data: what we collect, why, who gets it, how long we keep it, and your rights under Nigerian law.";
