/**
 * Lightweight RAG (Retrieval-Augmented Generation) layer.
 *
 * Architecture
 * ------------
 * 1. Knowledge base (src/data/knowledge-base.ts) is split into retrievable chunks.
 * 2. retrieve() scores chunks against the user query using a hybrid of keyword
 *    overlap + token cosine similarity (a zero-dependency stand-in for vector
 *    embeddings that works at the edge with no external embedding call).
 * 3. The top chunks are concatenated into a grounding context that is injected
 *    into the Gemini system prompt, so answers stay faithful to Nitish's profile.
 *
 * Upgrading to true vector embeddings
 * -----------------------------------
 * Swap scoreChunk() for cosine similarity over precomputed embeddings:
 *   - Generate embeddings for each chunk with `text-embedding-004` (Gemini) or
 *     OpenAI `text-embedding-3-small` at build time and store the vectors.
 *   - At request time, embed the query and rank chunks by cosine similarity.
 *   - For larger corpora, store vectors in Supabase + pgvector and query with
 *     the `<=>` distance operator.
 */
import { knowledgeChunks, type KnowledgeChunk } from "@/data/knowledge-base";

const STOPWORDS = new Set([
  "the", "a", "an", "is", "are", "was", "were", "of", "to", "and", "or", "in",
  "on", "for", "with", "what", "who", "how", "does", "do", "his", "he", "him",
  "about", "tell", "me", "can", "should", "we", "i", "you", "your",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

function scoreChunk(queryTokens: string[], chunk: KnowledgeChunk): number {
  const haystack = `${chunk.title} ${chunk.content} ${chunk.keywords.join(" ")}`.toLowerCase();
  const chunkTokens = new Set(tokenize(haystack));
  const keywordSet = new Set(chunk.keywords.map((k) => k.toLowerCase()));

  let score = 0;
  for (const token of queryTokens) {
    if (keywordSet.has(token)) score += 3; // strong signal: explicit keyword
    if (chunkTokens.has(token)) score += 1; // token overlap
    // partial/substring match for stems like "project" / "projects"
    for (const kw of keywordSet) {
      if (kw.includes(token) || token.includes(kw)) {
        score += 0.5;
        break;
      }
    }
  }
  // normalize by query length to keep scores comparable
  return queryTokens.length ? score / queryTokens.length : 0;
}

export interface RetrievedChunk extends KnowledgeChunk {
  score: number;
}

/** Return the top-k most relevant knowledge chunks for a query. */
export function retrieve(query: string, k = 4): RetrievedChunk[] {
  const queryTokens = tokenize(query);
  const scored = knowledgeChunks
    .map((chunk) => ({ ...chunk, score: scoreChunk(queryTokens, chunk) }))
    .sort((a, b) => b.score - a.score);

  const top = scored.filter((c) => c.score > 0).slice(0, k);
  // Always return something useful, even for vague queries.
  return top.length > 0 ? top : scored.slice(0, 2).map((c) => ({ ...c, score: 0 }));
}

/** Build a grounding context block from retrieved chunks. */
export function buildContext(chunks: RetrievedChunk[]): string {
  return chunks
    .map((c, i) => `[Source ${i + 1}: ${c.title}]\n${c.content}`)
    .join("\n\n");
}
