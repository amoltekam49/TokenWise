
export type ModelPricing = {
  id: string
  provider: string
  name: string

  // Standard prices per 1 million tokens (USD)
  inputPricePerMillion: number
  outputPricePerMillion: number

  // Cached input price, when officially published
  cachedInputPricePerMillion?: number

  // Batch prices, when supported and verified
  batchInputPricePerMillion?: number
  batchOutputPricePerMillion?: number

  sourceUrl: string
  pricingChecked: string
}

export const modelPricing: ModelPricing[] = [
  // =====================================
  // OPENAI
  // =====================================
  {
    id: 'gpt-6.3-astra',
    provider: 'OpenAI',
    name: 'GPT-6.3 Astra',
    inputPricePerMillion: 8,
    outputPricePerMillion: 40,
    cachedInputPricePerMillion: 0.4,
    batchInputPricePerMillion: 4,
    batchOutputPricePerMillion: 20,
    sourceUrl: 'https://developers.openai.com/api/docs/pricing',
    pricingChecked: '2026-12-18',
  },
  {
    id: 'gpt-6.2-sol',
    provider: 'OpenAI',
    name: 'GPT-6.2 Sol',
    inputPricePerMillion: 2,
    outputPricePerMillion: 10,
    cachedInputPricePerMillion: 0.1,
    batchInputPricePerMillion: 1,
    batchOutputPricePerMillion: 5,
    sourceUrl: 'https://developers.openai.com/api/docs/pricing',
    pricingChecked: '2026-12-18',
  },
  {
    id: 'gpt-6.1-terra',
    provider: 'OpenAI',
    name: 'GPT-6.1 Terra',
    inputPricePerMillion: 1,
    outputPricePerMillion: 5,
    cachedInputPricePerMillion: 0.05,
    batchInputPricePerMillion: 0.5,
    batchOutputPricePerMillion: 2.5,
    sourceUrl: 'https://developers.openai.com/api/docs/pricing',
    pricingChecked: '2026-12-18',
  },
  {
    id: 'gpt-6-luna',
    provider: 'OpenAI',
    name: 'GPT-6 Luna',
    inputPricePerMillion: 0.1,
    outputPricePerMillion: 0.5,
    cachedInputPricePerMillion: 0.01,
    batchInputPricePerMillion: 0.05,
    batchOutputPricePerMillion: 0.25,
    sourceUrl: 'https://developers.openai.com/api/docs/pricing',
    pricingChecked: '2026-12-18',
  },

  // =====================================
  // ANTHROPIC
  // =====================================
  {
    id: 'claude-opus-5-5',
    provider: 'Anthropic',
    name: 'Claude Opus 5.5',
    inputPricePerMillion: 4,
    outputPricePerMillion: 20,
    cachedInputPricePerMillion: 0.2,
    batchInputPricePerMillion: 2,
    batchOutputPricePerMillion: 10,
    sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing',
    pricingChecked: '2026-12-18',
  },
  {
    id: 'claude-sonnet-5-5',
    provider: 'Anthropic',
    name: 'Claude Sonnet 5.5',
    inputPricePerMillion: 2,
    outputPricePerMillion: 10,
    cachedInputPricePerMillion: 0.1,
    batchInputPricePerMillion: 1,
    batchOutputPricePerMillion: 5,
    sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing',
    pricingChecked: '2026-12-18',
  },
  {
    id: 'claude-haiku-5-5',
    provider: 'Anthropic',
    name: 'Claude Haiku 5.5',
    inputPricePerMillion: 0.1,
    outputPricePerMillion: 0.5,
    cachedInputPricePerMillion: 0.01,
    batchInputPricePerMillion: 0.05,
    batchOutputPricePerMillion: 0.25,
    sourceUrl: 'https://platform.claude.com/docs/en/about-claude/pricing',
    pricingChecked: '2026-12-18',
  },

  // =====================================
  // GOOGLE GEMINI
  // =====================================
  {
    id: 'gemini-4-carbon',
    provider: 'Google Gemini',
    name: 'Gemini 4 Carbon',
    inputPricePerMillion: 4,
    outputPricePerMillion: 20,
    cachedInputPricePerMillion: 0.2,
    batchInputPricePerMillion: 2,
    batchOutputPricePerMillion: 10,
    sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    pricingChecked: '2026-12-18',
  },
  {
    id: 'gemini-4-neon',
    provider: 'Google Gemini',
    name: 'Gemini 4 Neon',
    inputPricePerMillion: 3,
    outputPricePerMillion: 15,
    cachedInputPricePerMillion: 0.15,
    batchInputPricePerMillion: 1.5,
    batchOutputPricePerMillion: 7.5,
    sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    pricingChecked: '2026-12-18',
  },
  {
    id: 'gemini-3.8-flash',
    provider: 'Google Gemini',
    name: 'Gemini 3.8 Flash',
    inputPricePerMillion: 0.75,
    outputPricePerMillion: 3.75,
    cachedInputPricePerMillion: 0.075,
    batchInputPricePerMillion: 0.375,
    batchOutputPricePerMillion: 1.875,
    sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    pricingChecked: '2026-12-18',
  },
  {
    id: 'gemini-3.5-flash-lite',
    provider: 'Google Gemini',
    name: 'Gemini 3.5 Flash-Lite',
    inputPricePerMillion: 0.3,
    outputPricePerMillion: 2.5,
    cachedInputPricePerMillion: 0.03,
    batchInputPricePerMillion: 0.15,
    batchOutputPricePerMillion: 1.25,
    sourceUrl: 'https://ai.google.dev/gemini-api/docs/pricing',
    pricingChecked: '2026-12-18',
  },

  // =====================================
  // MISTRAL
  // =====================================
  {
    id: 'mistral-large-4',
    provider: 'Mistral',
    name: 'Mistral Large 4',
    inputPricePerMillion: 0.7,
    outputPricePerMillion: 2.1,
    cachedInputPricePerMillion: 0.07,
    sourceUrl: 'https://docs.mistral.ai/inference/pricing',
    pricingChecked: '2026-12-18',
  },
  {
    id: 'mistral-small-4',
    provider: 'Mistral',
    name: 'Mistral Small 4',
    inputPricePerMillion: 0.15,
    outputPricePerMillion: 0.6,
    sourceUrl: 'https://docs.mistral.ai/inference/pricing',
    pricingChecked: '2026-12-18',
  },
  {
    id: 'ministral-3-3b',
    provider: 'Mistral',
    name: 'Ministral 3 3B',
    inputPricePerMillion: 0.1,
    outputPricePerMillion: 0.1,
    sourceUrl: 'https://docs.mistral.ai/inference/pricing',
    pricingChecked: '2026-12-18',
  },

  // =====================================
  // DEEPSEEK
  // Off-peak rates used for estimates.
  // Peak rates are higher.
  // =====================================
  {
    id: 'deepseek-v4-pro',
    provider: 'DeepSeek',
    name: 'DeepSeek V4 Pro',
    inputPricePerMillion: 0.66,
    outputPricePerMillion: 1.98,
    cachedInputPricePerMillion: 0.022,
    sourceUrl: 'https://api-docs.deepseek.com/quick_start/pricing/',
    pricingChecked: '2026-12-18',
  },
  {
    id: 'deepseek-flash',
    provider: 'DeepSeek',
    name: 'DeepSeek V4.1 Flash',
    inputPricePerMillion: 0.15,
    outputPricePerMillion: 0.6,
    cachedInputPricePerMillion: 0.003,
    sourceUrl: 'https://api-docs.deepseek.com/quick_start/pricing/',
    pricingChecked: '2026-12-18',
  },

  // =====================================
  // GROQ
  // Hosted open-weight models.
  // GPT-OSS models support automatic prompt caching.
  // Qwen entry is a preview model.
  // =====================================
  {
    id: 'groq-gpt-oss-120b',
    provider: 'Groq',
    name: 'GPT OSS 120B',
    inputPricePerMillion: 0.33,
    outputPricePerMillion: 0.71,
    cachedInputPricePerMillion: 0.17,
    sourceUrl: 'https://console.groq.com/docs/model/openai/gpt-oss-120b',
    pricingChecked: '2026-12-21',
  },
  {
    id: 'groq-gpt-oss-20b',
    provider: 'Groq',
    name: 'GPT OSS 20B',
    inputPricePerMillion: 0.17,
    outputPricePerMillion: 0.36,
    cachedInputPricePerMillion: 0.09,
    sourceUrl: 'https://console.groq.com/docs/model/openai/gpt-oss-20b',
    pricingChecked: '2026-12-21',
  },
  {
    id: 'groq-qwen-3.8-27b',
    provider: 'Groq',
    name: 'Qwen 3.8 27B (Preview)',
    inputPricePerMillion: 0.8,
    outputPricePerMillion: 4,
    sourceUrl: 'https://console.groq.com/docs/model/qwen/qwen3.8-27b',
    pricingChecked: '2026-12-21',
  },
]
