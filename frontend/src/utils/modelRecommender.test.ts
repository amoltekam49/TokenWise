
import { describe, it, expect } from 'vitest'
import { recommendModels } from './modelRecommender'
import type { ModelPricing } from '../data/modelPricing'
import type { WorkloadInput } from './costCalculator'

const catalogue: ModelPricing[] = [
  {
    id: 'model-a',
    provider: 'Provider A',
    name: 'Model A',
    inputPricePerMillion: 10,
    outputPricePerMillion: 20,
    sourceUrl: 'https://example.com/a',
    pricingChecked: '2026-12-17',
  },
  {
    id: 'model-b',
    provider: 'Provider B',
    name: 'Model B',
    inputPricePerMillion: 2,
    outputPricePerMillion: 4,
    sourceUrl: 'https://example.com/b',
    pricingChecked: '2026-12-17',
  },
  {
    id: 'model-c',
    provider: 'Provider C',
    name: 'Model C',
    inputPricePerMillion: 1,
    outputPricePerMillion: 2,
    sourceUrl: 'https://example.com/c',
    pricingChecked: '2026-12-17',
  },
  {
    id: 'model-d',
    provider: 'Provider D',
    name: 'Model D',
    inputPricePerMillion: 5,
    outputPricePerMillion: 10,
    sourceUrl: 'https://example.com/d',
    pricingChecked: '2026-12-17',
  },
]

const workload: WorkloadInput = {
  requests: 1000,
  inputTokens: 1000,
  outputTokens: 500,
}

describe('recommendModels', () => {
  it('returns the cheapest alternative models first', () => {
    const results = recommendModels(workload, 'model-a', catalogue)

    expect(results.map((model) => model.modelId)).toEqual([
      'model-c',
      'model-b',
      'model-d',
    ])
  })

  it('does not include the currently selected model', () => {
    const results = recommendModels(workload, 'model-a', catalogue)

    expect(
      results.some((model) => model.modelId === 'model-a')
    ).toBe(false)
  })

  it('returns only three recommendations by default', () => {
    const results = recommendModels(workload, 'model-a', catalogue)

    expect(results).toHaveLength(3)
  })

  it('supports a custom recommendation limit', () => {
    const results = recommendModels(
      workload,
      'model-a',
      catalogue,
      undefined,
      1
    )

    expect(results).toHaveLength(1)
    expect(results[0].modelId).toBe('model-c')
  })

  it('calculates monthly savings correctly', () => {
    const results = recommendModels(workload, 'model-a', catalogue)

    const cheapestModel = results[0]

    expect(cheapestModel.monthlySavings).toBeCloseTo(18)
    expect(cheapestModel.savingsPercentage).toBeCloseTo(90)
  })

  it('throws an error when the current model does not exist', () => {
    expect(() =>
      recommendModels(workload, 'unknown-model', catalogue)
    ).toThrow('Current model not found: unknown-model')
  })

  it('returns an empty list when there are no alternatives', () => {
    const results = recommendModels(
      workload,
      'model-a',
      [catalogue[0]]
    )

    expect(results).toEqual([])
  })

  it('returns an empty list when the limit is zero', () => {
    const results = recommendModels(
      workload,
      'model-a',
      catalogue,
      undefined,
      0
    )

    expect(results).toEqual([])
  })
})
