# API Reference

All routes are Next.js Route Handlers under `src/app/api`. Base URL in development is `http://localhost:3000`.

---

## `POST /api/chat`

Powers the **AI Nitish** assistant. Retrieves relevant knowledge-base chunks (RAG) and asks Google Gemini to answer, grounded in Nitish's profile.

### Request

```jsonc
{
  "message": "Why should we hire him?",   // required, 1–2000 chars
  "history": [                              // optional, prior turns
    { "role": "user", "content": "Who is Nitish?" },
    { "role": "assistant", "content": "Nitish is a Full Stack Developer..." }
  ]
}
```

### Response `200`

```jsonc
{
  "answer": "Nitish should be hired because...",
  "sources": [{ "id": "hire", "title": "Why hire Nitish / startup fit" }],
  "grounded": true,
  "model": "gemini-1.5-flash"   // or "fallback" when no API key is set
}
```

### Errors

| Status | Body | Cause |
| ------ | ---- | ----- |
| `400`  | `{ "error": "Message is required" }` | Empty message / invalid JSON |
| `400`  | `{ "error": "Message too long (max 2000 chars)" }` | Oversized input |

> When `GEMINI_API_KEY` is missing or the AI service fails, the route returns a **grounded fallback** built directly from the knowledge base, so the assistant always responds.

---

## `GET /api/github`

Returns aggregated GitHub stats for the configured user. Cached for 1 hour (`revalidate = 3600`).

### Response `200`

```jsonc
{
  "profile": { "login": "NitishKalidandi", "name": "...", "avatar": "...", "followers": 0, "following": 0, "publicRepos": 0, "bio": "..." },
  "stats": { "totalStars": 0, "totalRepos": 0 },
  "languages": [{ "name": "TypeScript", "count": 5 }],
  "pinned": [{ "name": "repo", "description": "...", "url": "...", "language": "Python", "stars": 0, "forks": 0 }]
}
```

### Errors

| Status | Cause |
| ------ | ----- |
| `502`  | GitHub API unavailable / rate limited |
| `500`  | Unexpected fetch error |

> Set `GITHUB_TOKEN` to raise the unauthenticated rate limit (60/hr → 5000/hr).

---

## `POST /api/contact`

Validates and stores a contact message. Persists to Supabase when configured, otherwise logs server-side.

### Request

```jsonc
{
  "name": "Jane Recruiter",        // required, >= 2 chars
  "email": "jane@company.com",     // required, valid email
  "message": "We'd love to chat."  // required, >= 10 chars
}
```

### Response `200`

```json
{ "ok": true, "message": "Thanks! Your message has been received." }
```

### Errors

| Status | Body | Cause |
| ------ | ---- | ----- |
| `400`  | `{ "error": "Invalid JSON body" }` | Malformed body |
| `422`  | `{ "error": "Validation failed", "fields": { "email": "A valid email is required" } }` | Field validation |
