const SITE = "https://karthikpro.vercel.app";
const key = process.env.INDEXNOW_KEY;

if (!key) throw new Error("Missing INDEXNOW_KEY environment variable.");

const keyFileUrl = SITE + "/" + key + ".txt";
const keyResponse = await fetch(keyFileUrl);
const hostedKey = (await keyResponse.text()).trim();
if (!keyResponse.ok || hostedKey !== key) {
  throw new Error("IndexNow key verification failed: HTTP " + keyResponse.status);
}

const sitemapResponse = await fetch(SITE + "/sitemap.xml");
if (!sitemapResponse.ok) throw new Error("Could not fetch sitemap: HTTP " + sitemapResponse.status);
const sitemap = await sitemapResponse.text();
const urls = Array.from(sitemap.matchAll(/<loc>\s*(.*?)\s*<\/loc>/gi), function (match) { return match[1]; });
if (urls.length === 0) throw new Error("No URLs found in sitemap.xml.");

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: "karthikpro.vercel.app",
    key: key,
    keyLocation: keyFileUrl,
    urlList: urls
  })
});
const responseText = await response.text();
console.log("IndexNow response: HTTP " + response.status);
if (responseText) console.log(responseText);
if (![200, 202].includes(response.status)) throw new Error("IndexNow submission failed: HTTP " + response.status);
console.log("Submitted " + urls.length + " sitemap URL(s) to IndexNow.");
