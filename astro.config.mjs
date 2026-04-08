import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from "@astrojs/tailwind";

const githubOwner = "KSWU";
const githubRepo = "randomcode";
const customSite = process.env.SITE_URL;

// https://astro.build/config
export default defineConfig({
  output: "static",
  site: customSite ?? `https://${githubOwner}.github.io`,
  base: customSite ? undefined : `/${githubRepo}`,
  integrations: [mdx(), tailwind()]
});
