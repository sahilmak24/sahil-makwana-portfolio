import { KNOWLEDGE_CHUNKS, type KnowledgeChunk } from '../data/knowledgeBase';

export interface RetrievedChunk {
  chunk: KnowledgeChunk;
  score: number;
  matchedTerms: string[];
}

export interface RagResult {
  answer: string;
  sources: RetrievedChunk[];
  mode: 'local-rag' | 'remote-llm-rag';
  latencyMs: number;
}

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'in', 'on', 'at', 'to', 'for',
  'of', 'and', 'or', 'with', 'how', 'what', 'why', 'when', 'where', 'which',
  'did', 'does', 'do', 'can', 'could', 'about', 'tell', 'me', 'explain', 'work',
  'used', 'use', 'using', 'sahil', 'project', 'projects', 'system',
]);

const SYNONYMS: Record<string, string[]> = {
  oversell: ['flash', 'sale', 'lua', 'salegate', 'reserved', 'on_hand', 'concurrency', 'race'],
  overselling: ['flash', 'sale', 'lua', 'salegate', 'reserved', 'on_hand', 'concurrency'],
  concurrency: ['flash', 'lua', 'redis', 'transaction', 'idempotency', 'salegate'],
  payment: ['razorpay', 'cod', 'webhook', 'refund', 'expire', 'checkout'],
  pricing: ['paise', 'quote', 'rfq', 'tier', 'moq', 'coupon', 'b2b'],
  tax: ['gst', 'cgst', 'sgst', 'igst', 'tcs', 'tds', 'invoice', 'payout'],
  invoice: ['gst', 'pdf', 'pdfkit', 'gapless', 'orderwriter'],
  security: ['auth', 'otp', 'argon2', 'totp', 'rotation', 'dpdp', 'watermark', 'flag_secure', 'aes-256'],
  privacy: ['dpdp', 'export', 'anonymize', 'delete', 'pii'],
  scale: ['lakh', '10000', 'indexing', 'gin', 'btree', 'pgbouncer', 'k6', 'prometheus', 'pagination', 'kpi'],
  video: ['webrtc', 'livekit', 'sfu', 'meet', 'verification', 'pivc'],
  mobile: ['android', 'adaptive', 'react native', 'flag_secure', 'screen', 'mangobox', 'redux', 'navigation'],
  mango: ['mangobox', 'redux', 'postgresql', 'vendor', 'customer', 'admin', 'cart'],
  ai: ['face', 'face-api', 'ai-assisted'],
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9_.\-/]+/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

function expandQueryTokens(tokens: string[]): string[] {
  const expanded = new Set(tokens);
  for (const token of tokens) {
    const related = SYNONYMS[token];
    if (related) {
      for (const rel of related) expanded.add(rel);
    }
  }
  return Array.from(expanded);
}

/**
 * Retrieves the top-K most relevant knowledge chunks using weighted lexical +
 * metadata keyword scoring with query expansion.
 */
export function retrieveChunks(
  query: string,
  options: { projectId?: string; topK?: number } = {}
): RetrievedChunk[] {
  const { projectId, topK = 3 } = options;
  const rawTokens = tokenize(query);
  const queryTokens = expandQueryTokens(rawTokens);

  if (queryTokens.length === 0) {
    const fallback = projectId
      ? KNOWLEDGE_CHUNKS.filter((c) => c.projectId === projectId)
      : KNOWLEDGE_CHUNKS.slice(0, topK);
    return fallback.slice(0, topK).map((chunk) => ({
      chunk,
      score: 1,
      matchedTerms: [],
    }));
  }

  const scored: RetrievedChunk[] = KNOWLEDGE_CHUNKS.map((chunk) => {
    const contentLower = chunk.content.toLowerCase();
    const titleLower = `${chunk.projectTitle} ${chunk.section}`.toLowerCase();
    const keywordText = chunk.keywords.join(' ').toLowerCase();

    let score = 0;
    const matched = new Set<string>();

    // Boost if the user opened the assistant from a specific project context
    if (projectId && chunk.projectId === projectId) {
      score += 3.5;
    }

    // Exact phrase match bonus for multi-word queries
    const normalizedQuery = query.toLowerCase().trim();
    if (normalizedQuery.length > 4 && contentLower.includes(normalizedQuery)) {
      score += 6;
    }

    for (const token of queryTokens) {
      const isOriginal = rawTokens.includes(token);
      const weight = isOriginal ? 1.0 : 0.45;

      if (titleLower.includes(token)) {
        score += 3.0 * weight;
        matched.add(token);
      }
      if (keywordText.includes(token)) {
        score += 2.4 * weight;
        matched.add(token);
      }
      if (contentLower.includes(token)) {
        // Term-frequency saturation (BM25-inspired cap)
        const occurrences = contentLower.split(token).length - 1;
        const tf = (occurrences * 2.2) / (occurrences + 1.2);
        score += 1.6 * tf * weight;
        matched.add(token);
      }
    }

    return {
      chunk,
      score: Number(score.toFixed(2)),
      matchedTerms: Array.from(matched).slice(0, 6),
    };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return KNOWLEDGE_CHUNKS.slice(0, topK).map((chunk) => ({
      chunk,
      score: 0.5,
      matchedTerms: [],
    }));
  }

  return scored.slice(0, topK);
}

function buildGroundedAnswer(query: string, sources: RetrievedChunk[]): string {
  if (sources.length === 0) {
    return "I couldn't find a matching section in Sahil's portfolio knowledge base. Try asking about Radiaant Mart, Radiaant Meet, Trackify (FOS), PIVC, V-MER, or Sahil's skills and education.";
  }

  const primary = sources[0];
  const secondary = sources.slice(1).filter((s) => s.score >= primary.score * 0.45);

  const lines: string[] = [];
  lines.push(`**${primary.chunk.projectTitle} — ${primary.chunk.section}**`);
  lines.push(primary.chunk.content);

  if (secondary.length > 0) {
    lines.push('');
    lines.push('**Related Context:**');
    for (const item of secondary) {
      lines.push(`• **${item.chunk.projectTitle} (${item.chunk.section}):** ${item.chunk.content}`);
    }
  }

  // Helpful nudge if query looks very short
  if (query.trim().split(/\s+/).length <= 2) {
    lines.push('');
    lines.push('_Tip: Ask follow-ups like "How does the flash-sale Lua gate work?" or "Explain the GST & payout pipeline."_');
  }

  return lines.join('\n');
}

/**
 * Runs the full RAG pipeline:
 * 1. Retrieves top-K chunks from the local knowledge base.
 * 2. If VITE_RAG_API_URL is configured, sends { query, chunks } to the serverless
 *    LLM synthesizer with automatic fallback to grounded local synthesis.
 */
export async function askPortfolioRag(
  query: string,
  options: { projectId?: string; topK?: number } = {}
): Promise<RagResult> {
  const start = performance.now();
  const sources = retrieveChunks(query, options);
  const apiUrl = import.meta.env.VITE_RAG_API_URL as string | undefined;

  if (apiUrl) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          chunks: sources.map((s) => ({
            id: s.chunk.id,
            projectTitle: s.chunk.projectTitle,
            section: s.chunk.section,
            content: s.chunk.content,
            score: s.score,
          })),
        }),
      });

      if (response.ok) {
        const data = (await response.json()) as { answer?: string };
        if (data.answer) {
          return {
            answer: data.answer,
            sources,
            mode: 'remote-llm-rag',
            latencyMs: Math.round(performance.now() - start),
          };
        }
      }
    } catch {
      // Fall through cleanly to local grounded synthesis
    }
  }

  return {
    answer: buildGroundedAnswer(query, sources),
    sources,
    mode: 'local-rag',
    latencyMs: Math.max(1, Math.round(performance.now() - start)),
  };
}
