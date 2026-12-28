import { OFFICES, SITE, absoluteUrl } from "./site";
import type { Faq } from "./pages";

const BUSINESS_ID = `${SITE.url}/#business`;
const WEBSITE_ID = `${SITE.url}/#website`;

const place = (name: string) => {
  if (name === "Nigeria") return { "@type": "Country", name };
  if (name.endsWith("State") || name.endsWith("Territory")) return { "@type": "State", name };
  return { "@type": "City", name };
};

const postalAddress = (office: (typeof OFFICES)[number]) => ({
  "@type": "PostalAddress",
  streetAddress: office.street,
  addressLocality: office.city,
  addressRegion: office.region,
  addressCountry: SITE.country,
});

export const businessSchema = () => ({
  "@type": ["AutoRental", "LocalBusiness"],
  "@id": BUSINESS_ID,
  name: SITE.name,
  alternateName: SITE.alternateName,
  description: SITE.description,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/logo.png"),
  image: absoluteUrl(SITE.ogImage),
  telephone: [SITE.phone, SITE.phone2],
  email: SITE.email,
  identifier: { "@type": "PropertyValue", name: "RC number (Corporate Affairs Commission, Nigeria)", value: SITE.rcNumber },
  priceRange: "₦₦",
  currenciesAccepted: "NGN",
  paymentAccepted: "Cash, Bank Transfer, Mobile Payment",
  address: postalAddress(OFFICES[0]),
  location: OFFICES.map((office) => ({
    "@type": "Place",
    name: `${SITE.name}, ${office.city} office`,
    address: postalAddress(office),
  })),
  areaServed: [
    "Lagos", "Ibadan", "Abeokuta", "Osogbo", "Ilorin", "Akure", "Ado-Ekiti", "Abuja",
    "Lagos State", "Oyo State", "Ogun State", "Osun State", "Kwara State", "Ondo State",
    "Ekiti State", "Federal Capital Territory", "Nigeria",
  ].map(place),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE.phone,
    email: SITE.email,
    contactType: "reservations",
    areaServed: "NG",
    availableLanguage: ["English", "Yoruba"],
  },
  hasMap: SITE.googleMapsUrl,
  sameAs: [SITE.googleMapsUrl, SITE.whatsapp],
  knowsAbout: [
    "Car hire in Lagos", "Car hire in Ibadan", "Car hire in Abeokuta", "Car hire in Osogbo",
    "Car hire in Ilorin", "Car hire in Akure", "Car hire in Ado-Ekiti", "Car hire in Abuja", "Airport transfers",
    "Lagos to Ibadan transport", "Chauffeur service", "Corporate car hire",
    "Wedding car hire", "Interstate travel in Nigeria",
  ],
});

export const websiteSchema = () => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: absoluteUrl("/"),
  name: SITE.name,
  inLanguage: "en-NG",
  publisher: { "@id": BUSINESS_ID },
});

export const serviceSchema = (opts: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  areaServed: string[];
}) => ({
  "@type": "Service",
  "@id": `${absoluteUrl(opts.path)}#service`,
  name: opts.name,
  serviceType: opts.serviceType,
  description: opts.description,
  url: absoluteUrl(opts.path),
  provider: { "@id": BUSINESS_ID },
  areaServed: opts.areaServed.map(place),
  availableChannel: {
    "@type": "ServiceChannel",
    servicePhone: { "@type": "ContactPoint", telephone: SITE.phone },
    serviceUrl: absoluteUrl(opts.path),
  },
});

export const faqSchema = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const graph = (...nodes: object[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});

export const blogSchema = (posts: { slug: string; title: string; datePublished: string }[]) => ({
  "@type": "Blog",
  "@id": `${absoluteUrl("/blog")}#blog`,
  url: absoluteUrl("/blog"),
  name: `${SITE.name} Blog`,
  inLanguage: "en-NG",
  publisher: { "@id": BUSINESS_ID },
  blogPost: posts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: absoluteUrl(`/blog/${post.slug}`),
    datePublished: post.datePublished,
  })),
});

export const blogPostingSchema = (post: {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  keywords: string[];
}) => ({
  "@type": "BlogPosting",
  "@id": `${absoluteUrl(`/blog/${post.slug}`)}#article`,
  headline: post.title,
  description: post.description,
  url: absoluteUrl(`/blog/${post.slug}`),
  mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  datePublished: post.datePublished,
  dateModified: post.dateModified,
  inLanguage: "en-NG",
  keywords: post.keywords.join(", "),
  image: absoluteUrl(SITE.ogImage),
  author: { "@id": BUSINESS_ID },
  publisher: { "@id": BUSINESS_ID },
});
