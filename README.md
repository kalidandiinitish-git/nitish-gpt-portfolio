# Nitish Kalidandi — GPT-Style AI Portfolio

> A premium, OpenAI-inspired portfolio that feels like **"ChatGPT trained on Nitish Kalidandi."** Visitors chat with an AI assistant grounded in his real profile, projects, internships, and skills.

Full Stack Developer | AI Engineer · Hyderabad, India

[![CI](https://img.shields.io/badge/CI-GitHub_Actions-2088FF?logo=githubactions&logoColor=white)](.github/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss&logoColor=white)

---

## ✨ Features

- **AI Assistant ("Ask AI Nitish")** — ChatGPT-style interface with a RAG pipeline over a structured knowledge base, powered by Google Gemini, with a graceful no-key fallback.
- **Animated hero** — rotating titles, floating AI orb, animated grid, particle-style glow.
- **Full sections** — About, interactive Skills graph, Experience timeline, Projects with full case-study modals, Certifications, animated Achievements counters, live GitHub dashboard, and a validated Contact form.
- **Production-grade** — SEO (metadata, Open Graph, Twitter cards, JSON-LD, sitemap, robots, manifest), dynamic OG image, accessibility (skip link, ARIA, keyboard nav, reduced-motion), and security headers.
- **Tested** — Vitest unit tests + Playwright E2E, wired into GitHub Actions CI.

## 🧱 Tech Stack

| Layer | Tech |
| ----- | ---- |
| Frontend | Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, Shadcn-style UI, Lucide icons |
| Data/State | React Query, Zustand |
| AI | Google Gemini + custom RAG retrieval |
| Backend | Next.js Route Handlers (chat, github, contact) |
| Database | Supabase (PostgreSQL) — optional |
| Tooling | Vitest, Playwright, ESLint, GitHub Actions |
| Deploy | Vercel |

## 🚀 Quick Start

```bash
npm install
cp .env.example .env.local   # add GEMINI_API_KEY (optional but recommended)
npm run dev                  # http://localhost:3000
```

> The site runs with **zero configuration** — every external integration (Gemini, Supabase, GitHub token, analytics) is optional and degrades gracefully.

## 📜 Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run test` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end tests (Playwright) |

## 🗂️ Folder Structure

```
.
├── public/                     # static assets (icon, resume.pdf)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/route.ts    # AI assistant (RAG + Gemini)
│   │   │   ├── github/route.ts  # live GitHub dashboard data
│   │   │   └── contact/route.ts # contact form handler
│   │   ├── layout.tsx           # root layout + SEO metadata + JSON-LD
│   │   ├── page.tsx             # assembles all sections
│   │   ├── globals.css          # design tokens + utilities
│   │   ├── opengraph-image.tsx  # dynamic OG image
│   │   ├── sitemap.ts / robots.ts / manifest.ts
│   │   ├── icon.svg
│   │   └── loading / error / not-found
│   ├── components/
│   │   ├── sections/            # hero, chat-assistant, about, skills,
│   │   │                        # experience, projects, certifications,
│   │   │                        # achievements, github, contact
│   │   ├── motion/reveal.tsx    # Framer Motion helpers
│   │   ├── ui/button.tsx        # Shadcn-style primitive
│   │   ├── navbar.tsx / footer.tsx
│   │   ├── providers.tsx        # React Query provider
│   │   └── analytics.tsx        # GA + PostHog loaders
│   ├── data/knowledge-base.ts   # single source of truth (profile + RAG chunks)
│   └── lib/
│       ├── rag.ts               # retrieval / grounding
│       ├── site-config.ts       # site metadata + nav
│       └── utils.ts             # cn()
├── supabase/schema.sql          # PostgreSQL schema
├── tests/                       # unit (vitest) + e2e (playwright)
├── docs/                        # API, ARCHITECTURE, DEPLOYMENT
├── .github/workflows/ci.yml     # CI pipeline
├── tailwind.config.ts
├── next.config.mjs
└── vercel.json
```

## 🤖 How the AI Assistant Works

1. The visitor's question hits `POST /api/chat`.
2. `retrieve()` scores it against `knowledgeChunks` and selects the most relevant context.
3. The context grounds a Gemini prompt; the model answers strictly from Nitish's data.
4. No API key? A deterministic grounded answer is built from the knowledge base instead.

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full pipeline and the vector-embeddings upgrade path.

## 📚 Documentation

- [API Reference](docs/API.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)

## 🖼️ Customizing

- **Content**: edit `src/data/knowledge-base.ts` — it drives both the UI and the AI.
- **Branding**: `src/lib/site-config.ts` and the color tokens in `tailwind.config.ts`.
- **Resume**: replace `public/resume.pdf` with your real file.

## 🧪 Testing

```bash
npm run test       # Vitest unit tests (RAG + utils)
npm run test:e2e   # Playwright E2E (hero, assistant, contact)
```

## 📦 Deployment

One-click to Vercel — see [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md). After `npm install && npm run dev`, the portfolio runs locally; push to GitHub and import into Vercel to ship.

## 🤝 Contributing

Issues and PRs welcome. Run `npm run lint && npm run typecheck && npm run test` before opening a PR.

## 📄 License

MIT © Nitish Kalidandi — see [LICENSE](LICENSE).
