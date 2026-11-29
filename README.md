# Ben Watson · Engineering portfolio

An Astro site with TypeScript diagrams, CSS, and GSAP ScrollTrigger. The homepage copy, project links, experience entries, and study descriptions live in `src/content/portfolio.ts`. The motion and diagram controls live in `src/scripts/`.

## Develop

Use the Node version in `.node-version`.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

The build includes the earlier project pages and their media at their original URLs. Use the production preview when checking those archive routes locally.

## GitHub Pages

In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. The included workflow checks pull requests and deploys the static `dist/` output when changes reach `main`. It can also be run manually from the Actions tab.
