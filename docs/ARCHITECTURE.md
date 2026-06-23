# Architecture

## Overview

A single-page Next.js (App Router) portfolio with an AI assistant grounded in a structured knowledge base.

```
Browser
  │
  ├── / (Server Component)  ──► assembles section components
  │       Hero, ChatAssistant, About, Skills, Experience,
  │       Projects, Certifications, Achievements, GitHub, Contact
  │
  ├── POST /api/chat   ──► RAG retrieve() ──► Gemini ──► grounded answer
  ├── GET  /api/github ──► GitHub REST API (cached 1h)
  └── POST /api/contact──► validate ──► Supabase (optional)
```

## AI Assistant — RAG pipeline

1. **Knowledge base** (`src/data/knowledge-base.ts`): the single source of truth.
   The same data powers both the UI sections and the retrievable `knowledgeChunks`.
2. **Retrieval** (`src/lib/rag.ts`): `retrieve(query, k)` scores each chunk with a
   hybrid keyword + token-overlap score (a zero-dependency stand-in for vector
   embeddings) and returns the top-k.
3. **Grounding**: `buildContext()` formats chunks into a context block injected
   into Gemini's prompt.
4. **Generation** (`src/app/api/chat/route.ts`): Gemini answers using only the
   grounding context. Without an API key, a deterministic grounded fallback is
   returned so the feature never breaks.

### Embeddings / semantic search upgrade path

Swap the keyword scorer for cosine similarity over precomputed embeddings:

- Generate embeddings per chunk with `text-embedding-004` (Gemini) at build time.
- Store vectors in Supabase + `pgvector`.
- At request time, embed the query and rank by the `<=>` distance operator.

## Data flow & state

- **React Query** (`src/components/providers.tsx`) caches the GitHub dashboard fetch.
- **Local component state** drives the chat, contact form, and project modal.
- No global store is required for the current scope; `zustand` is included for future stateful features.

## Styling & design system

- **Tailwind CSS** with a custom OpenAI-inspired dark token set (`tailwind.config.ts`).
- **Framer Motion** for reveal, stagger, typing, counter, and modal animations.
- Tokens: `#0A0A0A` background, `#111111` surface, `#10A37F` primary, `#19C37D` accent.

## Folder structure

See the README for the full tree.
