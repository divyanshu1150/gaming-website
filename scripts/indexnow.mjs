// Submits every URL in the live sitemap to IndexNow (Bing, Yandex, Seznam,
// Naver, and engines that use Bing's index such as DuckDuckGo).
// Run after a deploy has finished: `npm run indexnow`
const HOST = "freeplayarena.com";
const KEY = "34e979cf8b24d6c1c8fface0e7643997";

const sitemap = await fetch(`https://${HOST}/sitemap.xml`).then((r) => r.text());
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
console.log(`Found ${urls.length} URLs in sitemap`);

// IndexNow accepts up to 10,000 URLs per request.
for (let i = 0; i < urls.length; i += 10000) {
  const batch = urls.slice(i, i + 10000);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `https://${HOST}/${KEY}.txt`,
      urlList: batch,
    }),
  });
  console.log(`Submitted ${batch.length} URLs → HTTP ${res.status} ${res.statusText}`);
}
