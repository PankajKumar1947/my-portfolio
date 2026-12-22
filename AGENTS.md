<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Overview

Personal portfolio built with **Next.js 16** (App Router), **React 19**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui** (`radix-ui`), using `pnpm` as the package manager.

### Key Directories

- `app/`: Next.js App Router routes (`(public)`, `(viewer)`, `api/`), `design-tokens.css`, and `globals.css`.
- `components/`: UI primitives (`ui/`), shared components (`common/`), layout (`layout/`), and context providers (`providers/`).
- `config/`: Application configuration (`config/index.ts`).
- `data/`: Static JSON content (`identity.json`, `projects.json`, `resume.json`, `site.json`).
- `lib/`: Utilities (`utils.ts`, `notion-utils.ts`).
- `services/`, `types/`, `validations/`: Domain services, TypeScript types, and Zod schemas.

### Commands

- `pnpm dev` — Start development server
- `pnpm build` — Production build
- `pnpm lint` — Run ESLint
