import { defineConfig } from 'astro/config';

const customDomain = process.env.SITE_CUSTOM_DOMAIN === 'true';

export default defineConfig({
  output: 'static',
  site: customDomain ? 'https://christoferberruz.com' : 'https://christoferberruz.github.io',
  base: customDomain ? '/' : '/christoferberruz.com',
  trailingSlash: 'always',
});
