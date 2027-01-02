// Draws the 1200x630 share cards into public/static/og. Needs Google Chrome.
// Run `npm run build && npm run og` after adding an essay or deck, then build again.
// Existing cards are kept: delete one to redraw it.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { decks } from '../src/data/decks.ts';

const OUT = 'public/static/og';
const W = 1200;
const H = 630;
const BATCH = 10;

const cards = [
  ['home', 'I lead private market investments at Rainmatter, backed by Zerodha', 'Dinesh Pai'],
  ['mint-street', 'Can you run the RBI for a term?', 'Policy game'],
  ['reforms', 'How venture capital was built in India, 1947 to 2026', 'Interactive timeline'],
  ['before-you-invest', 'Before you invest: 13 Indian financial products explained', 'Guide'],
  ['biocng', 'Where to build Bio-CNG plants in India', 'Map'],
  ...decks.map((d) => [`deck-${d.slug}`, d.title, 'Data brief']),
];
for (const slug of readdirSync('dist/blog', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
  const h1 = readFileSync(`dist/blog/${slug}/index.html`, 'utf8').match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (!h1) throw new Error(`No heading in essay ${slug}`);
  cards.push([`blog-${slug}`, h1[1].trim(), 'Essay']);
}

mkdirSync(OUT, { recursive: true });
const todo = cards.filter(([name]) => !existsSync(`${OUT}/${name}.png`));
const photo = pathToFileURL(resolve('public/static/images/dinesh_new.jpg')).href;
const tmp = mkdtempSync(join(tmpdir(), 'og-'));
try {
  for (let b = 0; b < todo.length; b += BATCH) {
    const batch = todo.slice(b, b + BATCH);
    const html = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Mono&family=Lora:wght@600&display=block"><style>
*{box-sizing:border-box;margin:0}body{background:#f7f5f0}
.c{width:${W}px;height:${H}px;padding:68px 76px;display:flex;flex-direction:column;justify-content:space-between;color:#1c1917;overflow:hidden}
.k,.f{font:26px 'DM Mono',monospace;color:#57534e}.t{font-family:Lora,serif;font-weight:600;line-height:1.16;letter-spacing:-.01em}
.f{display:flex;align-items:center;gap:22px;border-top:2px solid #1c1917;padding-top:28px}.f img{width:72px;height:72px;border-radius:50%;object-fit:cover;object-position:50% 20%}.f b{color:#1c1917;font-weight:400}
</style>${batch.map(([, title, kind]) => `<div class="c"><div class="k">${kind}</div><div class="t" style="font-size:${title.length > 75 ? 58 : title.length > 45 ? 68 : 82}px">${title}</div><div class="f"><img src="${photo}"><span><b>Dinesh Pai</b> &nbsp;dineshpai.in</span></div></div>`).join('')}`;
    const page = join(tmp, `${b}.html`);
    const shot = join(tmp, `${b}.png`);
    writeFileSync(page, html);
    // Extra height: headless Chrome leaves the bottom of the window unpainted
    execFileSync('google-chrome', ['--headless=new', '--hide-scrollbars', `--user-data-dir=${join(tmp, 'profile')}`, `--window-size=${W},${H * batch.length + 200}`, '--virtual-time-budget=6000', `--screenshot=${shot}`, pathToFileURL(page).href], { stdio: 'ignore', timeout: 50_000 });
    await Promise.all(batch.map(([name], i) => sharp(shot).extract({ left: 0, top: i * H, width: W, height: H }).png({ palette: true }).toFile(`${OUT}/${name}.png`)));
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
console.log(`Drew ${todo.length} cards, kept ${cards.length - todo.length}`);
