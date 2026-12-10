<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Portfolio development

- Inspect the existing code, data, routes, and assets before making changes. Work within the existing Next.js App Router project and preserve its visual identity.
- Keep the six engineering service categories, responsive layouts, animated homepage TV, project routes, and email contact flow. Keep TV autoplay running during mouse hover and retain playback controls and reduced-motion support.
- Keep firmware frames code-oriented. Manage projects, images, and presentation frames in the centralized project and showcase data.
- Preserve upstream attribution, licenses, evidence labels, and accurate implementation status. Use verified evidence for claims about builds, modifications, and tests.
- Run `npm run typecheck`, `npm test`, and `npm run build` before deployment. Check affected routes, images, and responsive behavior in a production preview.
- Keep credentials, secrets, private data, and local environment files out of Git. Check media permissions before committing or publishing.
- Preserve Git history and use reviewable commits. Never force-push or delete existing history.
- Keep the app compatible with Next.js static export. The GitHub Pages workflow publishes only `out/` from `main`. Use feature branches for review and deploy production changes only after the user explicitly approves the changes and destination.
