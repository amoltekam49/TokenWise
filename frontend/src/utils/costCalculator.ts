
export type WorkloadInput = {
  requests: number
  inputTokens: number
  outputTokens: number
  cacheShare?: number
  batchShare?: number
}

export type ModelPricing = {
  inputPricePerMillion: number
  outputPricePerMillion: number
  cachedInputPricePerMillion?: number
  batchInputPricePerMillion?: number
  batchOutputPricePerMillion?: number
}

export type CostBreakdown = {
  monthlyInputTokens: number
  monthlyOutputTokens: number
  cachedInputTokens: number
  batchInputTokens: number
  batchOutputTokens: number
  inputCost: number
  outputCost: number
  cachedInputCost: number
  batchCost: number
  committedUseDiscount: number
  totalBeforeCommittedDiscount: number
  totalCost: number
}

export function calculateMonthlyCost(
  workload: WorkloadInput,
  pricing: ModelPricing,
  committedUseDiscount: number = 0,
): CostBreakdown {
  const {
    requests,
    inputTokens,
    outputTokens,
    cacheShare = 0,
    batchShare = 0,
  } = workload

  const {
    inputPricePerMillion,
    outputPricePerMillion,
    cachedInputPricePerMillion,
    batchInputPricePerMillion,
    batchOutputPricePerMillion,
  } = pricing

  const values = [
    requests,
    inputTokens,
    outputTokens,
    cacheShare,
    batchShare,
    inputPricePerMillion,
    outputPricePerMillion,
    cachedInputPricePerMillion,
    batchInputPricePerMillion,
    batchOutputPricePerMillion,
    committedUseDiscount,
  ]

  if (!values.every((value) =>
    value === undefined || Number.isFinite(value)
  )) {
    throw new Error('All values must be valid numbers.')
  }

  if (
    requests < 0 ||
    inputTokens < 0 ||
    outputTokens < 0
  ) {
    throw new Error('Workload values cannot be negative.')
  }

  if (
    cacheShare < 0 ||
    cacheShare > 100 ||
    batchShare < 0 ||
    batchShare > 100
  ) {
    throw new Error('Cache and batch percentages must be between 0 and 100.')
  }

  if (
    committedUseDiscount < 0 ||
    committedUseDiscount > 100
  ) {
    throw new Error('Committed-use discount must be between 0 and 100.')
  }

  const prices = [
    inputPricePerMillion,
    outputPricePerMillion,
    cachedInputPricePerMillion,
    batchInputPricePerMillion,
    batchOutputPricePerMillion,
  ]

  if (prices.some((price) => price !== undefined && price < 0)) {
    throw new Error('Model prices cannot be negative.')
  }

  const monthlyInputTokens = requests * inputTokens
  const monthlyOutputTokens = requests * outputTokens

  // Batch pricing is used only when both batch prices are available.
  const batchPricingAvailable =
    batchInputPricePerMillion !== undefined &&
    batchOutputPricePerMillion !== undefined

  const effectiveBatchShare = batchPricingAvailable
    ? batchShare / 100
    : 0

  const normalShare = 1 - effectiveBatchShare

  // Batch traffic is separated first.
  const batchInputTokens =
    monthlyInputTokens * effectiveBatchShare

  const batchOutputTokens =
    monthlyOutputTokens * effectiveBatchShare

  // Caching applies only to the remaining normal traffic.
  const normalInputTokens =
    monthlyInputTokens * normalShare

  const cachedInputTokens =
    cachedInputPricePerMillion !== undefined
      ? normalInputTokens * (cacheShare / 100)
      : 0

  const uncachedInputTokens =
    normalInputTokens - cachedInputTokens

  const normalOutputTokens =
    monthlyOutputTokens * normalShare

  const cachedInputCost =
    (cachedInputTokens / 1_000_000) *
    (cachedInputPricePerMillion ?? inputPricePerMillion)

  const inputCost =
    (uncachedInputTokens / 1_000_000) *
    inputPricePerMillion

  const outputCost =
    (normalOutputTokens / 1_000_000) *
    outputPricePerMillion

  const batchCost =
    batchPricingAvailable
      ? (batchInputTokens / 1_000_000) *
          batchInputPricePerMillion +
        (batchOutputTokens / 1_000_000) *
          batchOutputPricePerMillion
      : 0

  const totalBeforeCommittedDiscount =
    inputCost + cachedInputCost + outputCost + batchCost

  // Apply the committed-use discount once to the calculated total.
  const committedUseDiscountAmount =
    totalBeforeCommittedDiscount * (committedUseDiscount / 100)

  const totalCost =
    totalBeforeCommittedDiscount - committedUseDiscountAmount

  return {
    monthlyInputTokens,
    monthlyOutputTokens,
    cachedInputTokens,
    batchInputTokens,
    batchOutputTokens,
    inputCost,
    outputCost,
    cachedInputCost,
    batchCost,
    committedUseDiscount: committedUseDiscountAmount,
    totalBeforeCommittedDiscount,
    totalCost,
  }
}
