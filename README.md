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

Wrangler deploys the contents of `dist/` to the assets-only Worker `amrit-rathie-website`. The [Wrangler config](wrangler.json) enables a public Workers URL, custom 404s, and isolated branch previews. Run `npm run deploy` for a manual production release or `npm run deploy:preview` for a preview of the current branch.

The HTML, error responses, and original `/favicon.svg` require revalidation. An unchanged page can return HTTP 304 using its ETag. Each document references a content-hashed favicon with a one-year immutable cache lifetime. The build generates the exact cache rule for that URL, so missing assets can be requested again after a new deployment.

### Workers Builds

Connect `Spaceface16518/website` at the repository root. Use `master` as the production branch and enable non-production branch builds. The commands below use the pinned Wrangler version and the Node version from `.nvmrc`.

| Build setting | Production | Pull request / branch preview |
| --- | --- | --- |
| Build command | `npm run check && npm run build` | `npm run check && npm run build` |
| Deploy command | `npx --no-install wrangler deploy --config wrangler.json` | `npx --no-install wrangler preview --config wrangler.json` |
| Dependency and build cache | Enabled | Enabled |

Cloudflare posts the build result and preview link to same-repository pull requests. GitHub Actions runs the local browser and routing tests on pull requests, including forks. The [Cloudflare Git integration guide](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/) describes provider access and branch behavior.
