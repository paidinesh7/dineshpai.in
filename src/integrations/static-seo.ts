import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { decks } from '../data/decks.ts';
import { SITE_URL, PERSON_ID, GOATCOUNTER_CODE } from '../data/site.ts';

interface StaticPage {
  file: string;
  /** Canonical path. Older copies point at the page that should rank. */
  path: string;
  title: string;
  description: string;
  image: string;
  datePublished?: string;
  section?: string;
}

const isoMonth = (label: string): string => {
  const date = new Date(`1 ${label} UTC`);
  if (Number.isNaN(date.getTime())) throw new Error(`Unreadable deck date: ${label}`);
  return date.toISOString().slice(0, 7);
};

const game = {
  path: '/mint-street/',
  title: 'Governor for a Term: The RBI Policy Game | Dinesh Pai',
  description: 'Can you run the Reserve Bank of India for a 3-year term (6 policy meetings) without breaking inflation, jobs, or the Rupee?',
  image: '/static/og/mint-street.png',
};

export const staticPages: StaticPage[] = [
  ...decks.map((deck) => ({
    file: `data-decks/${deck.slug}.html`,
    path: `/data-decks/${deck.slug}.html`,
    title: `${deck.title} | Dinesh Pai`,
    description: deck.subtitle,
    image: `/static/og/deck-${deck.slug}.png`,
    datePublished: isoMonth(deck.date),
    section: deck.category,
  })),
  { file: 'mint-street/index.html', ...game },
  { file: 'mint-street/mint_street_simple.html', ...game },
  { file: 'mint-street/mint_street_central_bank_game.html', ...game },
  {
    file: 'reforms/index.html',
    path: '/reforms/',
    title: 'How Venture Capital Was Built in India (1947 to 2026) | Dinesh Pai',
    description: 'How private investing and venture capital rules evolved in India, from 1947 share pricing controls to SEBI AIFs and the 2024 end of Angel Tax.',
    image: '/static/og/reforms.png',
  },
  {
    file: 'before-you-invest/index.html',
    path: '/before-you-invest/',
    title: 'Before You Invest: 13 Indian Financial Products Explained | Dinesh Pai',
    description: 'What 13 Indian financial products cost, risk and return, explained in six languages before you put money in.',
    image: '/static/og/before-you-invest.png',
  },
  {
    file: 'data-decks/biocng-hotspots-map.html',
    path: '/data-decks/biocng-hotspots-map.html',
    title: 'Where to Build Bio-CNG Plants in India | Dinesh Pai',
    description: 'A map of the best places in India to build Bio-CNG plants, and how the sites were chosen.',
    image: '/static/og/biocng.png',
  },
];

/** Hand-written pages in public/ that deserve their own search result. */
export const staticUrls = [...new Set(staticPages.map((page) => SITE_URL + page.path))];

const esc = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function headTags(page: StaticPage): string {
  const url = SITE_URL + page.path;
  const image = SITE_URL + page.image;
  const schema = {
    '@context': 'https://schema.org',
    '@type': page.datePublished ? 'Article' : 'WebPage',
    headline: page.title.replace(' | Dinesh Pai', ''),
    name: page.title.replace(' | Dinesh Pai', ''),
    description: page.description,
    url,
    image,
    datePublished: page.datePublished,
    articleSection: page.section,
    inLanguage: 'en-IN',
    author: { '@type': 'Person', '@id': PERSON_ID, name: 'Dinesh Pai', url: `${SITE_URL}/about/` },
  };
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}">`,
    '<meta name="author" content="Dinesh Pai">',
    `<link rel="canonical" href="${url}">`,
    '<meta property="og:site_name" content="Dinesh Pai">',
    `<meta property="og:type" content="${page.datePublished ? 'article' : 'website'}">`,
    `<meta property="og:title" content="${esc(page.title)}">`,
    `<meta property="og:description" content="${esc(page.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${image}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:site" content="@dineshpaii">',
    `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
  ];
  if (GOATCOUNTER_CODE) {
    // count.js ignores iframes by default, so decks embedded on /data/ are not double counted
    tags.push(`<script data-goatcounter="https://${GOATCOUNTER_CODE}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`);
  }
  return tags.join('\n');
}

/** Gives the standalone HTML files in public/ the same search and share tags as the Astro pages. */
export default function staticSeo(): AstroIntegration {
  return {
    name: 'static-seo',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        for (const page of staticPages) {
          const path = fileURLToPath(new URL(page.file, dir));
          const html = await readFile(path, 'utf8');
          const end = html.indexOf('</head>');
          if (end === -1) throw new Error(`No </head> in ${page.file}`);
          const head = html
            .slice(0, end)
            .replace(/<title>[\s\S]*?<\/title>/i, '')
            .replace(/<meta\s+(?:name|property)="(?:description|author|og:[^"]*|twitter:[^"]*)"[^>]*>/gi, '')
            .replace(/<link\s+rel="canonical"[^>]*>/gi, '');
          await writeFile(path, `${head}${headTags(page)}\n${html.slice(end).replace(/href="\/(data|thesis|portfolio)"/g, 'href="/$1/"')}`);
        }
        logger.info(`added search and share tags to ${staticPages.length} static pages`);
      },
    },
  };
}
