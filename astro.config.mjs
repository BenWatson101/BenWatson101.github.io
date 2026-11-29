import { cp, readdir } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

// The earlier project pages still have inbound links and use relative assets.
const archive = {
  name: 'portfolio-archive',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const names = await readdir(new URL('./', import.meta.url));
      const pages = names.filter((name) => name.endsWith('.html') && name !== 'index.html');
      await Promise.all([...pages, 'assets', 'style.css', 'index.js'].map((name) =>
        cp(new URL(name, import.meta.url), new URL(name, dir), { recursive: true })
      ));
    }
  }
};

export default defineConfig({
  site: 'https://benwatson101.github.io',
  integrations: [archive],
  devToolbar: { enabled: false }
});
