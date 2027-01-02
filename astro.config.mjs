import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import staticSeo, { staticUrls } from './src/integrations/static-seo.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://dineshpai.in',
  integrations: [react(), tailwind(), mdx(), sitemap({ customPages: staticUrls }), staticSeo()],
});
