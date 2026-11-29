# My Portfolio

A small, backend-free personal portfolio built with Next.js. Blog posts and notes are pulled directly from **Notion** at build/request time; projects come from a local JSON file. The only server route is the contact form, which sends email over SMTP via Nodemailer.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS + shadcn-style UI primitives
- Notion API (`@notionhq/client`, `notion-to-md`) for blog + notes
- Nodemailer for the contact form (no database)

## Getting started

```bash
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
| --- | --- |
| `NOTION_TOKEN` | Notion integration token |
| `NOTION_BLOG_PAGE_ID` | Notion database/page ID for blog posts |
| `NOTION_NOTES_PARENT_ID` | Notion parent page ID for notes |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` | SMTP credentials for contact email |
| `CONTACT_EMAIL` | Address that receives contact messages |
| `NEXT_PUBLIC_SITE_URL` | Public site URL (canonical/OG/sitemap) |

The full-stack version of this project (MongoDB, auth, admin dashboard, editors) is preserved on the `fullstack-backup` branch.

## Editing content

- **Blog posts & notes** — edit them in Notion. The site revalidates every 60 seconds.
- **Projects** — edit `data/projects.json`. No redeploy of a database required.
- **Profile & resume** — edit `config/profile.ts`, `data/resume.json`, `data/identity.json`, and `data/site.json`.

## Scripts

```bash
pnpm dev     # development server
pnpm build   # production build
pnpm start   # serve production build
pnpm lint    # eslint
```
