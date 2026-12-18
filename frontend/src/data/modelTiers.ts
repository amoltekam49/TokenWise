
export type QualityTier = 'frontier' | 'good-enough' | 'cheapest'

export type TaskType =
  | 'chat'
  | 'classification'
  | 'summarisation'
  | 'code'
  | 'rag'
  | 'agentic'

export type ModelTier = {
  modelId: string
  supportedTasks: TaskType[]
  quality: QualityTier
  reasoning: string
}

// IMPORTANT:
// Quality classifications are provisional product heuristics.
// They are not independently benchmark-verified.
// Update them when documented benchmark evidence is available.

export const modelTiers: ModelTier[] = [
  // =====================================
  // OPENAI
  // =====================================
  {
    modelId: 'gpt-6.3-astra',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'],
    quality: 'frontier',
    reasoning: 'Provisional frontier classification based on the provider positioning.',
  },
  {
    modelId: 'gpt-6.2-sol',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'],
    quality: 'good-enough',
    reasoning: 'Provisional balanced classification based on the provider positioning.',
  },
  {
    modelId: 'gpt-6.1-terra',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag'],
    quality: 'good-enough',
    reasoning: 'Provisional balanced classification; validate task-specific quality.',
  },
  {
    modelId: 'gpt-6-luna',
    supportedTasks: ['chat', 'classification', 'summarisation'],
    quality: 'cheapest',
    reasoning: 'Provisional low-cost classification for simpler workloads.',
  },

  // =====================================
  // ANTHROPIC
  // =====================================
  {
    modelId: 'claude-opus-5-5',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'],
    quality: 'frontier',
    reasoning: 'Provisional frontier classification based on the provider positioning.',
  },
  {
    modelId: 'claude-sonnet-5-5',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'],
    quality: 'good-enough',
    reasoning: 'Provisional balanced classification based on the provider positioning.',
  },
  {
    modelId: 'claude-haiku-5-5',
    supportedTasks: ['chat', 'classification', 'summarisation'],
    quality: 'cheapest',
    reasoning: 'Provisional low-cost classification for simpler workloads.',
  },

  // =====================================
  // GOOGLE GEMINI
  // =====================================
  {
    modelId: 'gemini-4-carbon',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'],
    quality: 'frontier',
    reasoning: 'Provisional frontier classification; benchmark evidence is still required.',
  },
  {
    modelId: 'gemini-4-neon',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'],
    quality: 'good-enough',
    reasoning: 'Provisional balanced classification; benchmark evidence is still required.',
  },
  {
    modelId: 'gemini-3.8-flash',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag'],
    quality: 'good-enough',
    reasoning: 'Provisional efficient-model classification based on provider positioning.',
  },
  {
    modelId: 'gemini-3.5-flash-lite',
    supportedTasks: ['chat', 'classification', 'summarisation'],
    quality: 'cheapest',
    reasoning: 'Provisional low-cost classification for simpler workloads.',
  },

  // =====================================
  // MISTRAL
  // =====================================
  {
    modelId: 'mistral-large-4',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'],
    quality: 'frontier',
    reasoning: 'Provisional frontier classification; validate against workload benchmarks.',
  },
  {
    modelId: 'mistral-small-4',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag'],
    quality: 'good-enough',
    reasoning: 'Provisional balanced classification for general-purpose workloads.',
  },
  {
    modelId: 'ministral-3-3b',
    supportedTasks: ['chat', 'classification', 'summarisation'],
    quality: 'cheapest',
    reasoning: 'Provisional low-cost classification for simpler tasks.',
  },

  // =====================================
  // DEEPSEEK
  // =====================================
  {
    modelId: 'deepseek-v4-pro',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'],
    quality: 'frontier',
    reasoning: 'Provisional classification for complex reasoning and agentic workloads.',
  },
  {
    modelId: 'deepseek-flash',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'],
    quality: 'good-enough',
    reasoning: 'Provisional efficient-model classification; validate for each task.',
  },

  // =====================================
  // GROQ
  // =====================================
  {
    modelId: 'groq-gpt-oss-120b',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'],
    quality: 'frontier',
    reasoning: 'Provisional classification based on model size and published capabilities.',
  },
  {
    modelId: 'groq-gpt-oss-20b',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag'],
    quality: 'good-enough',
    reasoning: 'Provisional balanced classification for general-purpose workloads.',
  },
  {
    modelId: 'groq-qwen-3.8-27b',
    supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'],
    quality: 'good-enough',
    reasoning: 'Preview model; provisional classification only. Not a production recommendation.',
  },
]
