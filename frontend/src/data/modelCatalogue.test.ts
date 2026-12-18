
import { describe, it, expect } from 'vitest'
import { modelPricing } from './modelPricing'
import { modelTiers } from './modelTiers'

describe('Model catalogue integrity', () => {
  it('contains all six required providers', () => {
    const providers = new Set(
      modelPricing.map((model) => model.provider),
    )

    expect(providers).toEqual(
      new Set([
        'OpenAI',
        'Anthropic',
        'Google Gemini',
        'Mistral',
        'DeepSeek',
        'Groq',
      ]),
    )
  })

  it('does not contain duplicate model IDs', () => {
    const ids = modelPricing.map((model) => model.id)

    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has a quality-tier entry for every pricing model', () => {
    const tierIds = new Set(
      modelTiers.map((tier) => tier.modelId),
    )

    for (const model of modelPricing) {
      expect(
        tierIds.has(model.id),
        `Missing quality tier for ${model.id}`,
      ).toBe(true)
    }
  })

  it('does not contain quality tiers for missing pricing models', () => {
    const pricingIds = new Set(
      modelPricing.map((model) => model.id),
    )

    for (const tier of modelTiers) {
      expect(
        pricingIds.has(tier.modelId),
        `Missing pricing entry for ${tier.modelId}`,
      ).toBe(true)
    }
  })

  it('does not contain duplicate quality-tier entries', () => {
    const ids = modelTiers.map((tier) => tier.modelId)

    expect(new Set(ids).size).toBe(ids.length)
  })

  it('contains valid non-negative model prices', () => {
    for (const model of modelPricing) {
      const prices = [
        model.inputPricePerMillion,
        model.outputPricePerMillion,
        model.cachedInputPricePerMillion,
        model.batchInputPricePerMillion,
        model.batchOutputPricePerMillion,
      ]

      for (const price of prices) {
        if (price !== undefined) {
          expect(Number.isFinite(price)).toBe(true)
          expect(price).toBeGreaterThanOrEqual(0)
        }
      }
    }
  })

  it('contains source URLs and pricing check dates', () => {
    for (const model of modelPricing) {
      expect(model.sourceUrl).toMatch(/^https:\/\//)
      expect(model.pricingChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })
})
