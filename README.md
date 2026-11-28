# Amrit Rathie’s portfolio

Solid 2 renders the homepage and custom 404 at build time. Each HTML file includes its own minified CSS. Project filtering uses native radio buttons and CSS, and project details use HTML disclosures. Both pages ship zero browser JavaScript.

## Local development

Use Node 22.23 or later in the 22.x line and run `npm ci`. Start `npm run dev` to rebuild on changes and serve the site with Cloudflare’s local asset runtime at `http://127.0.0.1:8787`. Refresh the page after editing. Set `HOST` and `PORT` to override the listen address.

Biographical content, projects, and work history live in [src/data/profile.ts](src/data/profile.ts). See [content sources](docs/CONTENT_SOURCES.md) for provenance.

## Build and verify

- `npm run check` checks TypeScript.
- `npm run build` writes the deployable site to `dist/`. Use `npm run preview` to serve that build.
- `npx playwright install chromium` installs the test browser. Run `npm test` to verify the prerendered content, filters, disclosures, and Cloudflare routing with JavaScript disabled.
- `npm run deploy:check` rebuilds and validates the Cloudflare upload locally without credentials.

## Cloudflare deployment

The target is an assets-only Worker named `amrit-rathie-website`. The [Worker config](cloudflare.config.ts) selects custom 404 handling. The [redirect rules](public/_redirects) preserve the legacy about link and the [header rules](public/_headers) apply to static responses.

For a manual release, run `npx cf auth login` and then `npm run deploy`. For Cloudflare Workers Builds, use the repository root, Node 22.23 or later in the 22.x line, `npm run build` as the build command, and `npx cf deploy ./dist` as the deploy command.

At cutover, verify the Worker URL, then attach `www.amritr.xyz` under the Worker’s **Domains & Routes**. The Vercel config disables automatic Git deployments for the migrated code. After cutover, the old integration can be disconnected. [Cloudflare static directory deployment](https://developers.cloudflare.com/cf/projects/#deploy-a-static-assets-directory)
