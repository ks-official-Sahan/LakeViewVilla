// Tell IndexNow search engines (Bing, Yandex, Seznam, Naver) which URLs changed.
// Runs automatically after each production deploy (.github/workflows/indexnow.yml).
// The key is public by design: it must match public/<key>.txt on the live site.
const HOST = "lakeviewtangalle.com";
const KEY = "a9c015a2597948a6a9c161135d6aa179";

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("No URLs found in the live sitemap");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
if (!res.ok) process.exit(1);
