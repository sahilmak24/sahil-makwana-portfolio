/**
 * Optional Serverless RAG Synthesis Endpoint (Vercel Edge / Cloudflare Worker compatible).
 * Set GEMINI_API_KEY in your hosting environment and VITE_RAG_API_URL=/api/rag
 * in your frontend environment to enable live LLM synthesis over retrieved chunks.
 * Without VITE_RAG_API_URL, the frontend uses grounded local retrieval synthesis automatically.
 */

export const config = {
  runtime: 'edge',
};

interface IncomingChunk {
  id: string;
  projectTitle: string;
  section: string;
  content: string;
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'GEMINI_API_KEY not configured' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { query, chunks } = (await req.json()) as {
    query?: string;
    chunks?: IncomingChunk[];
  };

  if (!query || !Array.isArray(chunks) || chunks.length === 0) {
    return new Response(JSON.stringify({ error: 'Invalid query or chunks' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const contextBlock = chunks
    .map((c) => `[${c.projectTitle} — ${c.section}]\n${c.content}`)
    .join('\n\n');

  const prompt = [
    "You are Sahil Makwana's Portfolio Assistant.",
    'Answer ONLY using the provided context. If the answer is not in the context, state that clearly.',
    'Keep the response concise, technical, and well-structured.',
    '',
    `Context:\n${contextBlock}`,
    '',
    `Question: ${query}`,
  ].join('\n');

  const geminiResponse = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  );

  if (!geminiResponse.ok) {
    return new Response(JSON.stringify({ error: 'Upstream LLM error' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const payload = (await geminiResponse.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const answer = payload.candidates?.[0]?.content?.parts?.[0]?.text ?? '';

  return new Response(JSON.stringify({ answer }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
