# Shilingi Web

### One domain for Shilingi's product experience and The Shilingi Times

Shilingi Web is a production website that brings together a fintech product landing page, a finance publication, and an editor-managed publishing system. The project gives the product and editorial teams one clear public home at **[shilingi.net](https://shilingi.net/)**.

**Live product:** [Shilingi app page](https://shilingi.net/app) · [The Shilingi Times](https://shilingi.net/) · [Privacy](https://shilingi.net/privacy) · [Terms](https://shilingi.net/terms)

## What the platform delivers

| Area | What is in production |
| --- | --- |
| Product experience | Shilingi landing page, app information, and Android invite links |
| Publication | Articles, categories, writer pages, newsletter signup, and RSS feed |
| Editorial operations | Payload CMS for drafts, publishing, writers, media, comments, and sponsors |
| Search foundations | Canonical URLs, article metadata, structured data, `robots.txt`, and a dynamic sitemap |
| Trust and ownership | Dedicated privacy and terms pages, plus Android invite links and Digital Asset Links configuration |

The site uses one canonical domain. The Times home is served at `/`, articles live under `/times/`, and the product page lives at `/app`. Legacy hostnames and Vercel production URLs redirect to the matching location on `shilingi.net`.

## Architecture

```mermaid
flowchart LR
  Readers[Readers and search engines] --> DNS[Cloudflare DNS]
  Editors[Editors] --> Admin[Payload admin]
  DNS --> Web[Next.js and Payload on Vercel]
  Admin --> Web
  Web --> DB[(PostgreSQL)]
  Web --> Media[(S3-compatible media storage)]
```

Cloudflare provides DNS. Website traffic connects directly to Vercel. Payload runs with the Next.js app and stores editorial data in PostgreSQL, with optional S3-compatible storage for media.

## Selected engineering work

- **Unified routing:** Middleware serves the publication and product surfaces from a single domain while preserving paths on redirects.
- **Editorial control:** Articles, writers, media, comments, subscribers, and sponsor placements are managed in Payload CMS.
- **Publishing safeguards:** Published stories require substantive copy and a relevant image. External images need descriptive alt text and a source credit. AI-assisted drafts stay drafts until an editor reviews them.
- **Search and sharing:** Page metadata, canonical URLs, NewsArticle structured data, RSS, `robots.txt`, and a sitemap are generated from published content.
- **Operational details:** Content changes revalidate article pages, feeds, and the sitemap. Android invites use `/.well-known/assetlinks.json`.

## Technology

- Next.js 16, React 19, and TypeScript
- Payload CMS 3
- PostgreSQL
- Tailwind CSS 4
- Vercel hosting and Cloudflare DNS
- S3-compatible object storage for media

## Run locally

**Requirements:** Node.js 20 or newer and npm.

1. Copy `.env.example` to `.env.local`.
2. Set `DATABASE_URL` and `PAYLOAD_SECRET`. Add S3-compatible storage credentials if you need persistent media uploads.
3. Install dependencies and start the app:

   ```bash
   npm install
   npm run dev
   ```

4. Visit [http://localhost:3000](http://localhost:3000). The Payload admin is at `/admin`.

Keep `.env.local` and all production credentials out of Git.

## Useful commands

```bash
npm run dev             # Start the development server
npm run build           # Create a production build
npm run start           # Serve a production build locally
npm run lint            # Run ESLint
npm run generate:types  # Regenerate Payload TypeScript types
npm run seed            # Add missing starter records
npm run ai:draft -- --topic "Topic" --category Money --dry-run
```

The optional drafting pipeline is an editorial aid. Generated copy is saved for human review and is not automatically published.

## Deployment

Production is hosted on Vercel at [shilingi.net](https://shilingi.net/). The environment variables, DNS setup, and Search Console notes are in [Production domain and search setup](docs/PRODUCTION_DOMAIN_AND_SEARCH.md).

For Android releases, add the Google Play App Signing SHA-256 fingerprint to `public/.well-known/assetlinks.json`. The local debug fingerprint is for development.
