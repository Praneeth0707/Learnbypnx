export function getServiceStatus() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
  const llmProvider = process.env.LLM_PROVIDER || '';
  const llmConfigured = Boolean(
    (llmProvider === 'openai' && process.env.OPENAI_API_KEY) ||
      (llmProvider === 'gemini' && process.env.GEMINI_API_KEY) ||
      process.env.OPENAI_API_KEY ||
      process.env.GEMINI_API_KEY,
  );
  const judgeConfigured = Boolean(process.env.CODE_JUDGE_URL);

  return {
    supabaseConfigured,
    llmConfigured,
    judgeConfigured,
  };
}
