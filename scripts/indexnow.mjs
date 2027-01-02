// Tells IndexNow (Bing and others) which pages exist, after a deploy.
import { readFileSync } from 'node:fs';
import { SITE_URL, INDEXNOW_KEY } from '../src/data/site.ts';

const keyLocation = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const urlList = [...readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

let live = false;
for (let i = 0; i < 12 && !live; i++) {
  live = (await fetch(keyLocation)).ok;
  if (!live) await new Promise((done) => setTimeout(done, 15_000));
}
if (!live) throw new Error(`Key file is not live: ${keyLocation}`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE_URL).host, key: INDEXNOW_KEY, keyLocation, urlList }),
});
if (!res.ok) throw new Error(`IndexNow answered ${res.status}: ${await res.text()}`);
console.log(`Submitted ${urlList.length} pages (${res.status})`);
