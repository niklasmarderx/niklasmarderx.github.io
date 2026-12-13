import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://niklasmarderx.github.io',
  output: 'static',
  markdown: {
    syntaxHighlight: 'shiki',
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
