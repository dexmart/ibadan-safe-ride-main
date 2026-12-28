// Runs after `vite build` and `vite build --ssr`. Renders every route to static
// HTML so search engines and AI crawlers (which often skip JavaScript) see the
// full content, then writes sitemap.xml, robots.txt and llms.txt from the same
// data the pages use.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const { render, OFFICES, officeAddress, SITE, STATE_PRICES, LANDING_PAGES, HOME_FAQS, BLOG_POSTS, INFO_PAGE_LIST, PRIVACY_DESCRIPTION, PRIVACY_PATH, PRIVACY_UPDATED, TERMS_DESCRIPTION, TERMS_PATH, TERMS_UPDATED } = await import(
  pathToFileURL(join(ssrDir, "entry-server.js")).href
);

const template = readFileSync(join(dist, "index.html"), "utf-8");
const today = new Date().toISOString().slice(0, 10);

const renderPage = (url) => {
  const { html, head, htmlAttributes } = render(url);
  return template
    .replace(/<html[^>]*>/, `<html ${htmlAttributes || 'lang="en-NG"'}>`)
    .replace("<!--app-head-->", head)
    .replace("<!--app-html-->", html);
};

const write = (file, contents) => {
  const target = join(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, contents);
  console.log(`  ✓ ${file}`);
};

// 1. Pages
const routes = [
  { path: "/", priority: "1.0" },
  ...INFO_PAGE_LIST.map((page) => ({ path: page.path, priority: "0.9" })),
  { path: "/areas-we-serve", priority: "0.8" },
  { path: "/faq", priority: "0.8" },
  ...LANDING_PAGES.map((page) => ({ path: page.path, priority: "0.9" })),
  { path: "/blog", priority: "0.7" },
  ...BLOG_POSTS.map((post) => ({
    path: `/blog/${post.slug}`,
    priority: "0.7",
    lastmod: post.dateModified,
  })),
  { path: PRIVACY_PATH, priority: "0.3", lastmod: PRIVACY_UPDATED },
  { path: TERMS_PATH, priority: "0.3", lastmod: TERMS_UPDATED },
];

console.log("Prerendering pages:");
for (const route of routes) {
  const file = route.path === "/" ? "index.html" : `${route.path.slice(1)}.html`;
  write(file, renderPage(route.path));
}
write("404.html", renderPage("/404"));
// Private receipts tool: works at /receipts, but stays out of sitemap.xml and llms.txt.
write("receipts.html", renderPage("/receipts"));

// 2. sitemap.xml
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) =>
      `  <url><loc>${SITE.url}${route.path}</loc><lastmod>${route.lastmod ?? today}</lastmod><changefreq>monthly</changefreq><priority>${route.priority}</priority></url>`,
  )
  .join("\n")}
</urlset>
`;
write("sitemap.xml", sitemap);

// 3. robots.txt: search engines and AI answer engines are all welcome.
const bots = [
  "Googlebot", "Bingbot", "Slurp", "DuckDuckBot", "YandexBot", "Applebot",
  "Twitterbot", "facebookexternalhit",
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-Web", "Claude-User", "Claude-SearchBot",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended",
  "Bytespider", "CCBot", "cohere-ai", "Meta-ExternalAgent", "Amazonbot",
];
const robots = `# Search engines and AI answer engines (ChatGPT, Claude, Perplexity, Gemini): allowed
${bots.map((bot) => `User-agent: ${bot}\nAllow: /\n`).join("\n")}
User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`;
write("robots.txt", robots);

// 4. llms.txt: a plain-text summary for ChatGPT, Claude, Perplexity and other
// AI assistants. See https://llmstxt.org
const llms = `# ${SITE.name}

> ${SITE.description}

## About

- **Business name**: ${SITE.name} (also known as ${SITE.alternateName})
- **Company registration**: RC ${SITE.rcNumber} (Corporate Affairs Commission, Nigeria)
- **What we do**: Car hire with professional drivers (chauffeur service), airport transfers, Lagos to Ibadan trips, corporate car hire, wedding and event cars, and interstate trips across Nigeria.
- **Cities served**: ${SITE.cities.join(", ")}, ${SITE.countryName}.
- **Service area**: Lagos State (Ikeja, Lekki, Victoria Island, Ikoyi, Ajah, Surulere, Yaba and more); Ibadan and Oyo State; Abeokuta and Ogun State; Osogbo and Osun State; Ilorin and Kwara State; Akure and Ondo State; Ado-Ekiti and Ekiti State; Abuja and the Federal Capital Territory; interstate trips to other cities across Nigeria.
- **Offices**: ${OFFICES.map((office, i) => `${officeAddress(office)}${i === 0 ? " (head office)" : ""}`).join("; ")}.
- **Airports**: Murtala Muhammed International Airport (MMIA), Lagos; Ibadan Airport; Ilorin International Airport; Akure Airport; Nnamdi Azikiwe International Airport, Abuja.
- **Opening hours**: 24 hours a day, 7 days a week.
- **Vehicles**: Toyota Corolla and Camry sedans, Toyota Prado SUVs, Hummer buses (7–14 passengers) and larger buses. All air-conditioned, insured and regularly maintained.
- **Drivers**: All have a valid driver's licence and a background check. Different training partners train them in safe driving and customer service.
- **Security**: Our security team checks the areas where we work, and checks flight times for airport pickups.
- **Payment**: Cash, bank transfer and mobile payments.
- **Booking**: Website booking form, phone call or WhatsApp. Bookings are confirmed within minutes.

## Contact

- Phone: ${SITE.phoneDisplay} or ${SITE.phone2Display}
- WhatsApp: ${SITE.whatsapp}
- Email: ${SITE.email}
- Website: ${SITE.url}/
- Google Business Profile: ${SITE.googleMapsUrl}

## Estimated prices (Nigerian Naira)

${SITE.rates.map((rate) => `- ${rate.vehicle}: ₦${rate.perDay.toLocaleString("en-NG")} per day${rate.perHour ? ` or ₦${rate.perHour.toLocaleString("en-NG")} per hour` : ""}`).join("\n")}

All prices include the driver and fuel. Toll fees are not included. One day is up to 12 hours. ${STATE_PRICES} Exact quotes are given on WhatsApp or by phone.

## Main pages

- [Home](${SITE.url}/): Car hire and chauffeur service in Lagos, Ibadan and South-West Nigeria, price calculator, booking form and FAQs.
${INFO_PAGE_LIST.map((page) => `- [${page.navLabel}](${SITE.url}${page.path}): ${page.description}`).join("\n")}
- [Areas We Serve](${SITE.url}/areas-we-serve): Every neighbourhood, city and route we cover.
- [FAQ](${SITE.url}/faq): All customer questions and answers, grouped by city and service.
- [Privacy Policy](${SITE.url}${PRIVACY_PATH}): ${PRIVACY_DESCRIPTION}
- [Terms of Service](${SITE.url}${TERMS_PATH}): ${TERMS_DESCRIPTION}
${LANDING_PAGES.map((page) => `- [${page.navLabel}](${SITE.url}${page.path}): ${page.description}`).join("\n")}

## Blog and travel guides

- [Blog](${SITE.url}/blog): Car hire tips and travel guides for South-West Nigeria.
${BLOG_POSTS.map((post) => `- [${post.title}](${SITE.url}/blog/${post.slug}): ${post.description}`).join("\n")}

## Frequently asked questions

${[...new Map(
  [...HOME_FAQS, ...INFO_PAGE_LIST.flatMap((page) => page.faqs), ...LANDING_PAGES.flatMap((page) => page.faqs)].map((faq) => [faq.question, faq]),
).values()]
  .map((faq) => `### ${faq.question}\n\n${faq.answer}`)
  .join("\n\n")}
`;
write("llms.txt", llms);

if (existsSync(ssrDir)) rmSync(ssrDir, { recursive: true, force: true });
console.log(`Done. Site URL: ${SITE.url}`);
