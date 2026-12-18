
import { describe, it, expect } from 'vitest'
import { calculateMonthlyCost } from './costCalculator'

describe('Cost Calculator', () => {
  const standardPricing = {
    inputPricePerMillion: 2,
    outputPricePerMillion: 8,
  }

  it('calculates standard monthly costs correctly', () => {
    const result = calculateMonthlyCost(
      { requests: 40000, inputTokens: 2000, outputTokens: 500 },
      standardPricing,
    )

    expect(result.monthlyInputTokens).toBe(80000000)
    expect(result.monthlyOutputTokens).toBe(20000000)
    expect(result.inputCost).toBe(160)
    expect(result.outputCost).toBe(160)
    expect(result.totalCost).toBe(320)
  })

  it('returns zero cost when there are zero requests', () => {
    const result = calculateMonthlyCost(
      { requests: 0, inputTokens: 2000, outputTokens: 500 },
      standardPricing,
    )

    expect(result.totalCost).toBe(0)
  })

  it('calculates correctly when output tokens are zero', () => {
    const result = calculateMonthlyCost(
      { requests: 1000, inputTokens: 1000, outputTokens: 0 },
      standardPricing,
    )

    expect(result.inputCost).toBe(2)
    expect(result.outputCost).toBe(0)
    expect(result.totalCost).toBe(2)
  })

  it('applies cached input pricing to the normal traffic', () => {
    const result = calculateMonthlyCost(
      {
        requests: 1000,
        inputTokens: 1000,
        outputTokens: 0,
        cacheShare: 50,
      },
      {
        ...standardPricing,
        cachedInputPricePerMillion: 0.5,
      },
    )

    expect(result.cachedInputTokens).toBe(500000)
    expect(result.inputCost).toBe(1)
    expect(result.cachedInputCost).toBe(0.25)
    expect(result.totalCost).toBe(1.25)
  })

  it('applies batch pricing to batch traffic', () => {
    const result = calculateMonthlyCost(
      {
        requests: 1000,
        inputTokens: 1000,
        outputTokens: 1000,
        batchShare: 50,
      },
      {
        ...standardPricing,
        batchInputPricePerMillion: 1,
        batchOutputPricePerMillion: 4,
      },
    )

    expect(result.batchInputTokens).toBe(500000)
    expect(result.batchOutputTokens).toBe(500000)
    expect(result.batchCost).toBe(2.5)
    expect(result.totalCost).toBe(7.5)
  })

  it('does not double-count caching and batch traffic', () => {
    const result = calculateMonthlyCost(
      {
        requests: 1000,
        inputTokens: 1000,
        outputTokens: 1000,
        cacheShare: 50,
        batchShare: 50,
      },
      {
        ...standardPricing,
        cachedInputPricePerMillion: 0.5,
        batchInputPricePerMillion: 1,
        batchOutputPricePerMillion: 4,
      },
    )

    expect(result.batchInputTokens).toBe(500000)
    expect(result.cachedInputTokens).toBe(250000)
    expect(result.inputCost).toBe(0.5)
    expect(result.cachedInputCost).toBe(0.125)
    expect(result.batchCost).toBe(2.5)
    expect(result.totalCost).toBe(7.125)
  })

  it('applies a 20% committed-use discount correctly', () => {
    const result = calculateMonthlyCost(
      { requests: 1000, inputTokens: 1000, outputTokens: 1000 },
      standardPricing,
      20,
    )

    expect(result.totalBeforeCommittedDiscount).toBe(10)
    expect(result.committedUseDiscount).toBe(2)
    expect(result.totalCost).toBe(8)
  })

  it('rejects a committed-use discount below 0%', () => {
    expect(() =>
      calculateMonthlyCost(
        { requests: 1000, inputTokens: 1000, outputTokens: 1000 },
        standardPricing,
        -10,
      ),
    ).toThrow('Committed-use discount must be between 0 and 100.')
  })

  it('rejects a committed-use discount above 100%', () => {
    expect(() =>
      calculateMonthlyCost(
        { requests: 1000, inputTokens: 1000, outputTokens: 1000 },
        standardPricing,
        120,
      ),
    ).toThrow('Committed-use discount must be between 0 and 100.')
  })

  it('rejects negative workload values', () => {
    expect(() =>
      calculateMonthlyCost(
        { requests: -100, inputTokens: 2000, outputTokens: 500 },
        standardPricing,
      ),
    ).toThrow('Workload values cannot be negative.')
  })

  it('rejects negative model prices', () => {
    expect(() =>
      calculateMonthlyCost(
        { requests: 1000, inputTokens: 2000, outputTokens: 500 },
        { inputPricePerMillion: -2, outputPricePerMillion: 8 },
      ),
    ).toThrow('Model prices cannot be negative.')
  })

  it('rejects percentages outside the valid range', () => {
    expect(() =>
      calculateMonthlyCost(
        {
          requests: 1000,
          inputTokens: 1000,
          outputTokens: 500,
          cacheShare: 120,
        },
        standardPricing,
      ),
    ).toThrow('Cache and batch percentages must be between 0 and 100.')
  })
})
