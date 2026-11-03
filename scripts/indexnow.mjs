// Tells Bing and other IndexNow search engines (https://www.indexnow.org)
// about every URL in the live sitemap. ChatGPT search relies heavily on Bing.
// Runs from GitHub Actions after each successful Vercel production deploy,
// or by hand: node scripts/indexnow.mjs
const SITE_URL = "https://www.safetypluscarhire.com";
const KEY = "20c005885274e124189c133280d41bad";

const sitemap = await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

if (urlList.length === 0) {
  console.error("No URLs found in the sitemap.");
  process.exit(1);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE_URL).host,
    key: KEY,
    keyLocation: `${SITE_URL}/${KEY}.txt`,
    urlList,
  }),
});

console.log(`IndexNow: submitted ${urlList.length} URLs, status ${response.status}`);
if (!response.ok && response.status !== 202) {
  console.error(await response.text());
  process.exit(1);
}
