export interface LlmChatOptions {
  systemPrompt: string;
  userPrompt: string;
  maxTokens?: number;
  timeoutMs?: number;
}

export interface LlmChatResult {
  content: string | null;
  provider: 'openrouter' | 'openai' | 'fallback';
  model?: string;
}

/** Returns true when at least one external LLM API key is configured. */
export function isLlmConfigured(): boolean {
  return Boolean(
    process.env.OPENROUTER_API_KEY ||
      process.env.OPENAI_API_KEY ||
      process.env.GEMINI_API_KEY,
  );
}

/** Executes a single chat completion against OpenRouter (preferred) or OpenAI with safe timeouts. */
export async function requestLlmChat(options: LlmChatOptions): Promise<LlmChatResult> {
  const providerPref = (process.env.LLM_PROVIDER || '').toLowerCase();
  const openRouterKey = process.env.OPENROUTER_API_KEY?.trim();
  const openAiKey = process.env.OPENAI_API_KEY?.trim();

  const useOpenAi = Boolean(openAiKey) && (providerPref === 'openai' || !openRouterKey);
  const useOpenRouter = Boolean(openRouterKey) && !useOpenAi;

  if (!useOpenRouter && !useOpenAi) {
    return { content: null, provider: 'fallback' };
  }

  const endpoint = useOpenRouter
    ? 'https://openrouter.ai/api/v1/chat/completions'
    : 'https://api.openai.com/v1/chat/completions';
  const apiKey = useOpenRouter ? openRouterKey! : openAiKey!;
  const model = useOpenRouter
    ? process.env.OPENROUTER_MODEL?.trim() || 'openrouter/free'
    : process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini';

  // Ensure enough token headroom so reasoning-capable OpenRouter models finish reasoning + emit final content.
  const maxTokens = useOpenRouter
    ? Math.max(options.maxTokens ?? 1200, 900)
    : options.maxTokens ?? 600;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  };

  if (useOpenRouter) {
    headers['HTTP-Referer'] =
      process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://learnbypnx.vercel.app';
    headers['X-Title'] = 'LEARN BY PNX';
  }

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: options.systemPrompt },
          { role: 'user', content: options.userPrompt },
        ],
        max_tokens: maxTokens,
      }),
      signal: AbortSignal.timeout(options.timeoutMs ?? 12000),
    });

    if (!res.ok) {
      return { content: null, provider: useOpenRouter ? 'openrouter' : 'openai', model };
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string | null } }[];
    };
    const content = data.choices?.[0]?.message?.content?.trim() || null;
    return {
      content,
      provider: useOpenRouter ? 'openrouter' : 'openai',
      model,
    };
  } catch {
    return { content: null, provider: useOpenRouter ? 'openrouter' : 'openai', model };
  }
}

/** Extracts the first valid JSON object from raw or markdown-fenced LLM output. */
export function extractJsonObject<T>(raw: string | null): T | null {
  if (!raw) return null;
  const cleaned = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try {
      return JSON.parse(match[0]) as T;
    } catch {
      return null;
    }
  }
}
