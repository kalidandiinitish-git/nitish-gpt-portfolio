# Deployment Guide

This project is optimized for **Vercel** but runs anywhere Next.js 15 runs.

## 1. Prerequisites

- Node.js 20+
- A Google Gemini API key (optional — the assistant falls back gracefully without it)
- (Optional) Supabase project, GitHub token, analytics + monitoring keys

## 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in what you need:

| Variable | Required | Purpose |
| -------- | -------- | ------- |
| `GEMINI_API_KEY` | Recommended | Enables full conversational AI. Get one at https://aistudio.google.com/app/apikey |
| `GEMINI_MODEL` | No | Defaults to `gemini-1.5-flash` |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for SEO/OG tags |
| `NEXT_PUBLIC_GITHUB_USERNAME` | No | Defaults to `NitishKalidandi` |
| `GITHUB_TOKEN` | No | Raises GitHub API rate limit |
| `NEXT_PUBLIC_SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` | No | Persist contact + chat messages |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics |
| `NEXT_PUBLIC_POSTHOG_KEY` | No | PostHog product analytics |
| `NEXT_PUBLIC_SENTRY_DSN` | No | Sentry monitoring |

## 3. Supabase Setup (optional)

1. Create a project at https://supabase.com.
2. Open the SQL editor and run `supabase/schema.sql`.
3. Copy the project URL + service role key into your env vars.

## 4. Gemini Setup

1. Visit https://aistudio.google.com/app/apikey and create a key.
2. Set `GEMINI_API_KEY`. The default model `gemini-1.5-flash` is fast and free-tier friendly.

## 5. Local Development

```bash
npm install
npm run dev
# open http://localhost:3000
```

## 6. Deploy to Vercel

1. Push the repo to GitHub.
2. Import it at https://vercel.com/new.
3. Add the environment variables in **Project Settings → Environment Variables**.
4. Deploy. Vercel auto-detects Next.js (config in `vercel.json`, region `bom1` / Mumbai).

### Custom Domain

Project Settings → Domains → add your domain and follow the DNS instructions. Update `NEXT_PUBLIC_SITE_URL` to match.

## 7. Analytics & Monitoring

- **Google Analytics / PostHog**: set the env vars; snippets load only when present (`src/components/analytics.tsx`).
- **Sentry**: add `NEXT_PUBLIC_SENTRY_DSN` and the Sentry SDK if you want error tracking.

## 8. Production Checklist

- [ ] `GEMINI_API_KEY` set in Vercel
- [ ] `NEXT_PUBLIC_SITE_URL` matches your domain
- [ ] Replaced `public/resume.pdf` with your real resume
- [ ] `npm run build` passes locally
- [ ] `npm run test` passes
- [ ] Lighthouse: Performance / SEO / Accessibility ≥ 90
- [ ] Supabase schema applied (if using persistence)
- [ ] OG image renders at `/opengraph-image`

## 9. CI/CD

`.github/workflows/ci.yml` runs lint → typecheck → unit tests → build on every push and PR to `main`. Connect the repo to Vercel for automatic preview + production deploys.
