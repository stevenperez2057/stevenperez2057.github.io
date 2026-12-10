# Steven Perez Engineering Portfolio

A static engineering portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide, and MDX. The homepage TV, service tabs, project directory, and case studies run from the exported site.

## Local development

Use Node.js 24.x. From the repository root:

```sh
npm ci
npm run dev
```

Open http://localhost:3000 for Fast Refresh. In PowerShell, use `npm.cmd` if the npm script shim is blocked. To verify the release:

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

The preview serves `out/` at http://localhost:3001/. The build exports the homepage, `/projects/`, every project detail page, and `/privacy/` as HTML. Known legacy service, about, contact, process, and lab URLs have static redirect pages.

## GitHub Pages deployment

The existing [GitHub repository](https://github.com/stevenperez2057/stevenperez2057.github.io) is a user site, so the base path is empty. [Open the public portfolio](https://stevenperez2057.github.io/).

1. In the repository, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. This replaces the branch-root publishing source.
2. Push a verified release to `main` or manually run **Deploy portfolio to GitHub Pages** from the Actions tab with `main` selected. The workflow installs Node.js 24, runs `npm ci`, builds the app, and publishes only `out/`.
3. Check the Actions deployment result and open the public URL. The homepage, project pages, images, and TV should match the local export.

GitHub Pages serves static files. Project inquiries open the visitor’s email app using the public address from `src/site.ts`. The exported site uses no inquiry API or private environment variables. The earlier server routes are available in Git history. Optional `SITE_URL` overrides the build’s canonical origin and sitemap, which default to the existing Pages domain for production.

### Updating the live site

```sh
git switch main
git pull --ff-only origin main
git switch -c update/portfolio
npm ci
npm run dev
```

After editing:

```sh
npm run typecheck
npm test
npm run build
git status --short
git add -- <reviewed-files>
git diff --cached
git commit -m "Describe the portfolio update"
git push -u origin update/portfolio
gh pr create --base main --fill
```

After review, merge into `main` to publish at the same URL. To roll back, revert the problematic commit and merge or push the revert to `main`. GitHub Actions publishes the reverted snapshot.

- [Next.js static export](https://nextjs.org/docs/app/guides/static-exports)
- [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Content and project evidence

- Edit identity, engagement steps and inquiry categories in `src/site.ts`, and service requirements and deliverables in `src/services.ts`.
- Edit the 12 reference projects in `src/practical-projects.ts`. The project directory, homepage and TV all consume the enabled collection exported by `src/projects.ts`. The asset folder prefix selects the service. Array position sets the default display order, and an explicit `order` or `enabled` can override it.
- A reference entry can define credited upstream `media`, original `illustrations`, optional videos and documents, and an ordered `presentation` list. Each presentation frame can set its title, description and duration, and its image can reference any gallery filename. An entry without an explicit list starts with one frame using its cover and a companion image.
- Add lab content in `src/lab.ts`. Each entry opens inline in the homepage Engineering Lab.
- Store each project's images under `public/images/projects/<slug>/<evidence-type>/`. Use folders such as `actual/`, `illustrative/` and `ai-concept/`. Put specifications, schematics, test reports and supporting documents under that project's public asset folder only when approved for publication. Configure the appropriate gallery classifications, document links, code excerpts, repository links and demo videos in the project record.
- The 12 practical entries are **Reference projects**. Their case studies link to the original sources and separate upstream work, portfolio illustrations, proposed tests and verified personal contributions. The five initial concepts retain separate case-study URLs.
- Eight MIT-licensed upstream images were converted to WebP from the local plant-watering, ESP8266 smart-home and LM2596 buck-converter snapshots. The original author credits and license notices accompany the images. The other published assets are labeled illustrations. Local copies with unconfirmed media permissions are linked through attribution rather than published.
- The About section uses [Soldering workbench](https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg) by Windell Oskay under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), resized and cropped for display.
- Design tokens and responsive style rules are in `app/portfolio.css`. Tailwind CSS is loaded through `app/globals.css`. Manrope, Inter and JetBrains Mono are loaded with system fallbacks.
