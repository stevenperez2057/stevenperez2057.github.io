# Steven Perez Engineering Portfolio

A scrolling homepage and engineering project directory for Steven Perez, independent Embedded Systems & Firmware Engineer. It uses Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide, MDX, Zod and React Hook Form.

## Local development

Requires Node.js 24 or newer. From the repository root:

```sh
npm ci
npm run dev
```

Open http://localhost:3000 for development with Fast Refresh. In PowerShell environments that block the npm script shim, use `npm.cmd`. Run `npm test` to check inquiry validation and the mocked Resend and Turnstile integrations. Use `npm run build` followed by `npm run preview` to preview the production build at http://localhost:3001/. The production preview serves the last build.

Run these checks before sharing a preview or publishing.

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

The project directory is at `/projects`, with case studies at `/projects/<slug>` and the original concept URLs preserved. Former service, about, contact, process and lab URLs redirect to their homepage sections. The privacy policy is at `/privacy`.

## Deployment

### GitHub and Vercel setup

The repository at [stevenperez2057/stevenperez2057.github.io](https://github.com/stevenperez2057/stevenperez2057.github.io) supplies the source for the Vercel deployment. Use the URL assigned to the Vercel project for the running portfolio. GitHub Pages is a separate static host. Its current branch-root publishing setting can render this README, while Vercel runs the App Router homepage, image optimizer, and inquiry endpoint.

1. Confirm the GitHub owner and the current Vercel project and production domain before publishing. Check `git remote -v`. If no GitHub repository exists for this portfolio, create an empty **private** repository named `steven-perez-portfolio` under the approved owner. Add its verified HTTPS clone URL with `git remote add origin <verified-clone-url>`. If a repository already exists, fetch and inspect its history and default branch before integrating local commits.
2. Authenticate as the approved GitHub account with `gh auth login --hostname github.com --web --git-protocol https` and run `gh auth setup-git`. Review `git status --short` and the staged filenames and diff before pushing the approved initial commit with `git push -u origin main`.
3. For an existing public site, open its current Vercel project and connect the approved GitHub repository in **Settings → Git**. Keep its existing production domain. For a first deployment, import the approved repository into the confirmed Vercel team. Authorize the Vercel GitHub App for that repository.
4. Use the **Next.js** framework preset, the repository root (`.`), Node.js **24.x**, and the default build settings. The framework is declared in `vercel.json`, and the Node major is pinned in `package.json`. Leave the output directory override blank so Vercel deploys the Next.js runtime.
5. Set **Production → Branch Tracking** to `main` and configure the variables below before approving a production deployment. Feature branches create previews with their own environment configuration.
6. Verify the production domain, sitemap, project routes, image loads, and TV playback. Submit a real inquiry and confirm receipt once the production mail settings are configured.

For another Node host, run `npm ci`, `npm run build`, then `npm start`.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Existing public HTTPS origin, for canonical URLs, sitemap, sharing metadata and same-origin form validation. Set it for the Production build and runtime. Leave it unset on branch previews so they use preview indexing settings. |
| `RESEND_API_KEY` | Server-only sending key. |
| `INQUIRY_FROM` | Address on the verified Resend domain, such as `Steven Perez <inquiries@your-domain.example>`. |
| `TURNSTILE_SITE_KEY` | Optional public site key for the deployed hostname. Configure both Turnstile variables together. |
| `TURNSTILE_SECRET_KEY` | Optional server-only verification secret. |

For local configuration, copy `.env.example` to `.env.local`. Inquiries go to `stevenperez2057@gmail.com`, with the visitor's address as the reply-to. Missing email configuration disables submission and displays the direct email option. The endpoint validates the request origin, body size, form fields, honeypot and optional Turnstile challenge. It applies in-memory limits per instance, using Vercel's trusted forwarding header on Vercel and a shared request bucket on other hosts. For multi-instance hosting, configure shared limits at ingress.

Preview deployments can use the direct email fallback. To test live email from a preview, configure separate preview mail settings and a Turnstile hostname for that preview if enabled. Keep secrets in Vercel environment settings or an ignored local environment file.

### Updating the live website

```sh
git switch main
git pull --ff-only origin main
git switch -c update/portfolio
npm ci
npm run dev
```

After editing, stop the local server if needed and verify the change.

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

Review the Vercel preview linked to the pull request. Merge after approval to deploy at the existing production URL.

For an immediate rollback, choose a known-good production deployment in Vercel and use **Instant Rollback**. To bring source history back into sync, use `git revert <commit-sha>` on a branch and submit the revert through the preview and approval workflow. The production branch keeps its history.

- [Resend send email API](https://resend.com/docs/api-reference/emails/send-email)
- [Cloudflare Turnstile validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
- [Next.js deployment](https://nextjs.org/docs/app/getting-started/deploying)
- [Vercel Git deployments](https://vercel.com/docs/git)
- [Vercel environment settings](https://vercel.com/docs/environment-variables)
- [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)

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
