# Ben Watson · Portfolio

The homepage is an Astro page with a filterable project list and expandable project entries.

- Edit the introduction, projects and experience in `src/pages/index.astro`. Each project uses a stable ID for its direct link and a `data-kind` for filtering.
- Add new photos and clips to `public/portfolio/` and reference them as `/portfolio/filename`. The original projects still use the files in `assets/`.
- Homepage styles and interactions live in `src/styles/portfolio.css` and `src/scripts/portfolio.js`.

## Engineering notebook

The previous homepage lives at `/notebook/`. Its Astro source is `src/pages/notebook.astro`.

- Edit profile, experience, and mechanical or control studies in `src/content/portfolio.ts`.
- Edit the Cognate introduction and mode comparison, plus JUOM copy and sources, in `src/content/projects.ts`.
- Edit the Cognate Stage 1 architecture layers and pinned evidence in `src/content/cognate-architecture.ts`.
- Edit the save-request study labels in `src/content/states.ts`.
- Diagram components live in `src/components/`, with the interaction and scroll controllers in `src/scripts/`.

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
