# svahasta.com

Astro site, served by Cloudflare Workers static assets.

- `npm install`, then `npm run dev` to work locally (drafts are visible)
- `npm run build` to build into `dist/` (drafts are left out)

## Add a post

Create `src/content/writing/my-post.md`. The file name becomes the URL.

    ---
    title: My post
    description: One line about it.
    date: 2027-01-05
    reviewed: 2027-01-05
    ---

The build fails if a published post has no `reviewed` date. Use `draft: true` until you have checked it.

## Add a project

Add an entry to `projects` in `src/site.ts`.

## Deploy

Pushing to `main` deploys through Cloudflare Workers Builds. Other branches get a preview URL.
Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
