# Awais Ahmad — Portfolio & Blog

Personal portfolio and MDX blog for **Awais Ahmad** (Full Stack Developer & Cyber Security Enthusiast), built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

Live site: [awaisahmad.me](https://awaisahmad.me)

## Features

- **Next.js 14 App Router** — Server Components, dynamic blog routes (`/blog/[slug]`), and dynamic `/sitemap.xml`
- **MDX Blog** — Markdown + JSX posts in `posts/` parsed with `gray-matter` and `next-mdx-remote`, with search, category filtering, and automatic reading-time calculation
- **Projects & Certificates** — Interactive project cards/dialogs (`components/data/projects.ts`) and certificate showcase (`components/data/certificates.ts`)
- **Theme & Motion** — Dark/light mode via `next-themes`, animations via `framer-motion`, and toast notifications via `sonner`
- **Pages & Endpoints** — `/`, `/about`, `/projects`, `/blog`, `/blog/[slug]`, `/contact`, `/preview`, and `/api/subscribe`

## Tech Stack

- **Framework**: Next.js 14 (`next` 14.2.4)
- **Language**: TypeScript 5
- **Styling & UI**: Tailwind CSS, `@tailwindcss/typography`, Radix UI, `lucide-react`
- **Animations**: Framer Motion
- **Content**: MDX (`@next/mdx`, `next-mdx-remote`, `gray-matter`)
- **Deployment**: Vercel (`vercel.json`)

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/awais5301/Portfolio.git
cd Portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Copy `.env.example` to `.env.local` and set any required environment variables.

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000).

### Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run type-check` — Run `tsc --noEmit`

## Writing Blog Posts

Add `.mdx` files to `posts/`. `utils/mdx.ts` reads frontmatter and computes `readingTime` automatically:

```yaml
---
title: "My First Blog Post"
date: "2024-01-10"
author: "Awais Ahmad"
tags: ["Cybersecurity", "Web"]
excerpt: "Short summary shown on blog cards."
category: "Security"
featureImage:
  url: "/blog/example.png"
  alt: "Cover image description"
---
```

## Customization

See [HOW_TO_CUSTOMIZE.md](HOW_TO_CUSTOMIZE.md) for full details. Key files:

- **Profile & Socials**: `lib/profile-config.ts`
- **Projects**: `components/data/projects.ts`
- **Certificates**: `components/data/certificates.ts`
- **Theme & Styles**: `tailwind.config.ts`, `app/globals.css`, `app/layout.tsx`
- **Metadata**: `app/metadata.ts`

## Project Structure

- `app/` — App Router pages, layouts, metadata, `sitemap.xml`, and `api/subscribe`
- `components/` — UI components, `components/ui/` primitives, and `components/data/`
- `lib/` — `profile-config.ts` and utility helpers
- `posts/` — MDX blog posts
- `public/` — Static assets (`images/`, `blog/`, `projects/`, `certificates/`, `Resume/`)
- `utils/` — MDX loader (`utils/mdx.ts`)

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment instructions (configured for Vercel via `vercel.json`).

## License

MIT — see [LICENSE.md](LICENSE.md).
