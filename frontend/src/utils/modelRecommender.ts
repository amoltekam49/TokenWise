
import type { WorkloadInput } from './costCalculator'
import type { ModelPricing } from '../data/modelPricing'
import {
  modelTiers,
  type QualityTier,
  type TaskType,
} from '../data/modelTiers'
import { calculateMonthlyCost } from './costCalculator'

export type ModelRecommendation = {
  modelId: string
  provider: string
  modelName: string
  monthlyCost: number
  monthlySavings: number
  savingsPercentage: number
  quality: QualityTier
  reasoning: string
}

type RecommendationOptions = {
  task: TaskType
  quality: QualityTier
}

export function recommendModels(
  workload: WorkloadInput,
  currentModelId: string,
  catalogue: ModelPricing[],
  options?: RecommendationOptions,
  limit: number = 3,
  committedUseDiscount: number = 0,
): ModelRecommendation[] {
  const currentModel = catalogue.find(
    (model) => model.id === currentModelId,
  )

  if (!currentModel) {
    throw new Error(`Current model not found: ${currentModelId}`)
  }

  if (limit <= 0) {
    return []
  }

  // Apply the same discount to both models for a fair comparison.
  const currentMonthlyCost = calculateMonthlyCost(
    workload,
    currentModel,
    committedUseDiscount,
  ).totalCost

  const qualityOrder: QualityTier[] = [
    'cheapest',
    'good-enough',
    'frontier',
  ]

  const recommendations = catalogue
    .filter((model) => model.id !== currentModelId)
    .filter((model) => {
      if (!options) return true

      const tier = modelTiers.find(
        (item) => item.modelId === model.id,
      )

      if (!tier) return false

      if (!tier.supportedTasks.includes(options.task)) {
        return false
      }

      const requiredLevel = qualityOrder.indexOf(options.quality)
      const candidateLevel = qualityOrder.indexOf(tier.quality)

      return (
        requiredLevel !== -1 &&
        candidateLevel >= requiredLevel
      )
    })
    .map((model) => {
      const monthlyCost = calculateMonthlyCost(
        workload,
        model,
        committedUseDiscount,
      ).totalCost

      const monthlySavings =
        currentMonthlyCost - monthlyCost

      const savingsPercentage =
        currentMonthlyCost > 0
          ? (monthlySavings / currentMonthlyCost) * 100
          : 0

      const tier = modelTiers.find(
        (item) => item.modelId === model.id,
      )

      return {
        modelId: model.id,
        provider: model.provider,
        modelName: model.name,
        monthlyCost,
        monthlySavings,
        savingsPercentage,
        quality: tier?.quality ?? 'cheapest',
        reasoning:
          tier?.reasoning ?? 'No quality information available.',
      }
    })
    .sort((a, b) => {
      if (a.monthlyCost !== b.monthlyCost) {
        return a.monthlyCost - b.monthlyCost
      }

      return a.modelName.localeCompare(b.modelName)
    })

  return recommendations.slice(0, limit)
}
