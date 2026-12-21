
import { useEffect, useState } from 'react'
import { modelPricing } from '../data/modelPricing'
import type { QualityTier, TaskType } from '../data/modelTiers'
import {
  calculateMonthlyCost,
  type CostBreakdown,
} from '../utils/costCalculator'
import {
  recommendModels,
  type ModelRecommendation,
} from '../utils/modelRecommender'
import WorkloadIntake from './WorkloadIntake'

// Meterline's illustrative committed-use discount.
const METERLINE_COMMITTED_USE_DISCOUNT = 20

type Workload = {
  id: number
  name: string
  provider: string
  model: string
  requests: number
  inputTokens: number
  outputTokens: number
  task: string
  quality: string
  cacheShare: number
  batchShare: number
}

type AnalysisResult = {
  workloadName: string
  provider: string
  model: string
  currentCost: number
  optimized: CostBreakdown
  savings: number
  savingsBreakdown: {
    batchSavings: number
    cachingSavings: number
    committedUseSavings: number
  }
  recommendations: ModelRecommendation[]
}

const providers = [
  ...new Set(modelPricing.map((item) => item.provider)),
]

const getModels = (provider: string) =>
  modelPricing.filter((item) => item.provider === provider)

const firstProvider = providers[0]
const firstModel = getModels(firstProvider)[0]

const createWorkload = (id: number): Workload => ({
  id,
  name: '',
  provider: firstProvider,
  model: firstModel.name,
  requests: 40000,
  inputTokens: 2000,
  outputTokens: 500,
  task: 'chat',
  quality: 'good-enough',
  cacheShare: 60,
  batchShare: 20,
})

// Generate a URL containing the workload information.
const createShareableUrl = (workloads: Workload[]) => {
  const reportData = {
    workloads,
    createdAt: new Date().toISOString(),
  }

  const encodedData = btoa(
    encodeURIComponent(JSON.stringify(reportData)),
  )

  const url = new URL(window.location.href)
  url.searchParams.set('report', encodedData)

  return url.toString()
}

// Restore workloads when someone opens a shared URL.
const loadSharedWorkloads = (): Workload[] | null => {
  try {
    const params = new URLSearchParams(window.location.search)
    const encodedData = params.get('report')

    if (!encodedData) {
      return null
    }

    const decodedData = decodeURIComponent(atob(encodedData))
    const reportData = JSON.parse(decodedData)

    if (
      !reportData ||
      !Array.isArray(reportData.workloads) ||
      reportData.workloads.length === 0
    ) {
      return null
    }

    return reportData.workloads.map(
      (saved: Partial<Workload>, index: number) => {
        const fallback = createWorkload(index + 1)

        const provider =
          typeof saved.provider === 'string' &&
          getModels(saved.provider).length > 0
            ? saved.provider
            : fallback.provider

        const availableModels = getModels(provider)

        const model =
          typeof saved.model === 'string' &&
          availableModels.some((item) => item.name === saved.model)
            ? saved.model
            : availableModels[0].name

        const validNumber = (
          value: unknown,
          defaultValue: number,
        ) =>
          typeof value === 'number' && Number.isFinite(value)
            ? value
            : defaultValue

        return {
          ...fallback,
          ...saved,
          id: index + 1,
          name:
            typeof saved.name === 'string'
              ? saved.name
              : fallback.name,
          provider,
          model,
          requests: validNumber(saved.requests, fallback.requests),
          inputTokens: validNumber(
            saved.inputTokens,
            fallback.inputTokens,
          ),
          outputTokens: validNumber(
            saved.outputTokens,
            fallback.outputTokens,
          ),
          cacheShare: validNumber(
            saved.cacheShare,
            fallback.cacheShare,
          ),
          batchShare: validNumber(
            saved.batchShare,
            fallback.batchShare,
          ),
          task:
            typeof saved.task === 'string'
              ? saved.task
              : fallback.task,
          quality:
            typeof saved.quality === 'string'
              ? saved.quality
              : fallback.quality,
        }
      },
    )
  } catch (error) {
    console.error('Could not load shared report:', error)
    return null
  }
}

function WorkloadForm() {
  const [workloads, setWorkloads] = useState<Workload[]>(() => {
    // Shared URL takes priority over locally saved workloads.
    const sharedWorkloads = loadSharedWorkloads()

    if (sharedWorkloads) {
      return sharedWorkloads
    }

    try {
      const savedWorkloads = localStorage.getItem('tokenwise-workloads')

      if (savedWorkloads) {
        const parsedWorkloads = JSON.parse(savedWorkloads)

        if (Array.isArray(parsedWorkloads) && parsedWorkloads.length > 0) {
          return parsedWorkloads.map((workload: Workload) => {
            const validModels = getModels(workload.provider)

            if (validModels.length === 0) {
              return createWorkload(workload.id)
            }

            const modelExists = validModels.some(
              (item) => item.name === workload.model,
            )

            return {
              ...workload,
              model: modelExists
                ? workload.model
                : validModels[0].name,
            }
          })
        }
      }
    } catch (error) {
      console.error('Could not load saved workloads:', error)
    }

    return [createWorkload(1)]
  })

  const [analysisResults, setAnalysisResults] =
    useState<AnalysisResult[] | null>(null)

  const [shareUrl, setShareUrl] = useState('')
  const [shareMessage, setShareMessage] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(
        'tokenwise-workloads',
        JSON.stringify(workloads),
      )
    } catch (error) {
      console.error('Could not save workloads:', error)
    }
  }, [workloads])

  const updateWorkload = (
    id: number,
    field: keyof Workload,
    value: string | number,
  ) => {
    setWorkloads((current) =>
      current.map((workload) =>
        workload.id === id
          ? { ...workload, [field]: value }
          : workload,
      ),
    )

    setAnalysisResults(null)
    setShareUrl('')
    setShareMessage('')
  }

  const addWorkload = () => {
    setWorkloads((current) => [
      ...current,
      createWorkload(Date.now()),
    ])

    setAnalysisResults(null)
    setShareUrl('')
    setShareMessage('')
  }

  // Add a workload extracted by the free local parser.
  const addParsedWorkload = (parsedWorkload: {
    name: string
    requests: number
    inputTokens: number
    outputTokens: number
    task: string
  }) => {
    setWorkloads((current) => {
      const newWorkload: Workload = {
        ...createWorkload(current[0]?.id ?? Date.now()),
        ...parsedWorkload,
      }

      if (current.length === 1 && !current[0].name.trim()) {
        return [newWorkload]
      }

      return [...current, { ...newWorkload, id: Date.now() }]
    })

    setAnalysisResults(null)
    setShareUrl('')
    setShareMessage('')
  }

  const removeWorkload = (id: number) => {
    setWorkloads((current) =>
      current.filter((workload) => workload.id !== id),
    )

    setAnalysisResults(null)
    setShareUrl('')
    setShareMessage('')
  }

  const validateWorkloads = () => {
    if (workloads.length === 0) {
      alert('Please add at least one workload.')
      return false
    }

    for (const workload of workloads) {
      if (!workload.name.trim()) {
        alert('Please enter a name for every workload.')
        return false
      }

      if (
        !Number.isFinite(workload.requests) ||
        workload.requests <= 0
      ) {
        alert('Monthly requests must be greater than zero.')
        return false
      }

      if (
        !Number.isFinite(workload.inputTokens) ||
        !Number.isFinite(workload.outputTokens) ||
        workload.inputTokens < 0 ||
        workload.outputTokens < 0
      ) {
        alert('Token values must be valid numbers and cannot be negative.')
        return false
      }

      if (
        !Number.isFinite(workload.cacheShare) ||
        !Number.isFinite(workload.batchShare) ||
        workload.cacheShare < 0 ||
        workload.cacheShare > 100 ||
        workload.batchShare < 0 ||
        workload.batchShare > 100
      ) {
        alert('Cache and batch percentages must be between 0 and 100.')
        return false
      }

      const selectedModel = modelPricing.find(
        (item) =>
          item.provider === workload.provider &&
          item.name === workload.model,
      )

      if (!selectedModel) {
        alert(`Pricing not found for ${workload.model}.`)
        return false
      }
    }

    return true
  }

  const handleAnalyze = () => {
    if (!validateWorkloads()) {
      return
    }

    try {
      const results: AnalysisResult[] = workloads.map((workload) => {
        const selectedModel = modelPricing.find(
          (item) =>
            item.provider === workload.provider &&
            item.name === workload.model,
        )

        if (!selectedModel) {
          throw new Error(`Pricing not found for ${workload.model}.`)
        }

        const baseInput = {
          requests: workload.requests,
          inputTokens: workload.inputTokens,
          outputTokens: workload.outputTokens,
        }

        const currentBreakdown = calculateMonthlyCost(
          baseInput,
          {
            inputPricePerMillion: selectedModel.inputPricePerMillion,
            outputPricePerMillion: selectedModel.outputPricePerMillion,
          },
        )

        // Calculate batch pricing separately, without caching or discount.
        const batchOnly = calculateMonthlyCost(
          {
            ...baseInput,
            batchShare: workload.batchShare,
          },
          {
            inputPricePerMillion: selectedModel.inputPricePerMillion,
            outputPricePerMillion: selectedModel.outputPricePerMillion,
            batchInputPricePerMillion:
              selectedModel.batchInputPricePerMillion,
            batchOutputPricePerMillion:
              selectedModel.batchOutputPricePerMillion,
          },
        )

        // Calculate caching and batch pricing together, without discount.
        const cachedAndBatch = calculateMonthlyCost(
          {
            ...baseInput,
            cacheShare: workload.cacheShare,
            batchShare: workload.batchShare,
          },
          {
            inputPricePerMillion: selectedModel.inputPricePerMillion,
            outputPricePerMillion: selectedModel.outputPricePerMillion,
            cachedInputPricePerMillion:
              selectedModel.cachedInputPricePerMillion,
            batchInputPricePerMillion:
              selectedModel.batchInputPricePerMillion,
            batchOutputPricePerMillion:
              selectedModel.batchOutputPricePerMillion,
          },
        )

        // Final optimized cost includes the illustrative discount.
        const optimized = calculateMonthlyCost(
          {
            ...baseInput,
            cacheShare: workload.cacheShare,
            batchShare: workload.batchShare,
          },
          {
            inputPricePerMillion: selectedModel.inputPricePerMillion,
            outputPricePerMillion: selectedModel.outputPricePerMillion,
            cachedInputPricePerMillion:
              selectedModel.cachedInputPricePerMillion,
            batchInputPricePerMillion:
              selectedModel.batchInputPricePerMillion,
            batchOutputPricePerMillion:
              selectedModel.batchOutputPricePerMillion,
          },
          METERLINE_COMMITTED_USE_DISCOUNT,
        )

        const recommendations = recommendModels(
          {
            ...baseInput,
            cacheShare: workload.cacheShare,
            batchShare: workload.batchShare,
          },
          selectedModel.id,
          modelPricing,
          {
            task: workload.task as TaskType,
            quality: workload.quality as QualityTier,
          },
          3,
          METERLINE_COMMITTED_USE_DISCOUNT,
        )

        const savings =
          currentBreakdown.totalCost - optimized.totalCost

        const savingsBreakdown = {
          batchSavings:
            currentBreakdown.totalCost - batchOnly.totalCost,
          cachingSavings:
            batchOnly.totalCost - cachedAndBatch.totalCost,
          committedUseSavings: optimized.committedUseDiscount,
        }

        return {
          workloadName: workload.name,
          provider: workload.provider,
          model: workload.model,
          currentCost: currentBreakdown.totalCost,
          optimized,
          savings,
          savingsBreakdown,
          recommendations,
        }
      })

      setAnalysisResults(results)
      setShareUrl('')
      setShareMessage('')
    } catch (error) {
      console.error('Cost analysis failed:', error)
      alert('Something went wrong while calculating costs.')
    }
  }

  // Generate a shareable link and try to copy it.
  const handleShareReport = async () => {
    if (!validateWorkloads()) {
      return
    }

    try {
      const url = createShareableUrl(workloads)
      setShareUrl(url)

      await navigator.clipboard.writeText(url)
      setShareMessage('Link copied! You can now share your report.')
    } catch (error) {
      console.error('Could not copy share link:', error)
      setShareMessage(
        'Your link is ready below. Select and copy it manually.',
      )
    }
  }

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setShareMessage('Link copied successfully!')
    } catch (error) {
      console.error('Could not copy share link:', error)
      setShareMessage(
        'Please select the link and copy it manually.',
      )
    }
  }

  const totalCurrentCost =
    analysisResults?.reduce(
      (total, result) => total + result.currentCost,
      0,
    ) ?? 0

  const totalOptimizedCost =
    analysisResults?.reduce(
      (total, result) => total + result.optimized.totalCost,
      0,
    ) ?? 0

  const totalBatchSavings =
    analysisResults?.reduce(
      (total, result) =>
        total + result.savingsBreakdown.batchSavings,
      0,
    ) ?? 0

  const totalCachingSavings =
    analysisResults?.reduce(
      (total, result) =>
        total + result.savingsBreakdown.cachingSavings,
      0,
    ) ?? 0

  const totalDiscount =
    analysisResults?.reduce(
      (total, result) =>
        total + result.savingsBreakdown.committedUseSavings,
      0,
    ) ?? 0

  const totalSavings =
    Math.round(
      (totalCurrentCost - totalOptimizedCost + Number.EPSILON) * 100,
    ) / 100

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount)

  return (
    <section className="workload-section" id="analyze">
      <div className="workload-heading">
        <div>
          <span className="section-eyebrow">COST ANALYSIS</span>
          <h2>Tell us about your AI workload</h2>
          <p>
            Enter your usage details to discover where you could save.
          </p>
        </div>

        <span className="workload-count">
          {workloads.length} workload{workloads.length > 1 ? 's' : ''}
        </span>
      </div>

      <WorkloadIntake onAddWorkload={addParsedWorkload} />

      {workloads.map((workload, index) => (
        <article className="workload-card" key={workload.id}>
          <div className="workload-card-header">
            <div>
              <span className="workload-number">
                WORKLOAD {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{workload.name || 'Untitled workload'}</h3>
            </div>

            {workloads.length > 1 && (
              <button
                type="button"
                className="remove-button"
                onClick={() => removeWorkload(workload.id)}
              >
                Remove
              </button>
            )}
          </div>

          <div className="form-grid">
            <label className="field full-width">
              Workload name
              <input
                value={workload.name}
                onChange={(event) =>
                  updateWorkload(workload.id, 'name', event.target.value)
                }
                placeholder="e.g. Customer support assistant"
              />
            </label>

            <label className="field">
              Provider
              <select
                value={workload.provider}
                onChange={(event) => {
                  const provider = event.target.value
                  const availableModels = getModels(provider)

                  setWorkloads((current) =>
                    current.map((item) =>
                      item.id === workload.id
                        ? {
                            ...item,
                            provider,
                            model: availableModels[0].name,
                          }
                        : item,
                    ),
                  )

                  setAnalysisResults(null)
                  setShareUrl('')
                  setShareMessage('')
                }}
              >
                {providers.map((provider) => (
                  <option key={provider} value={provider}>
                    {provider}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              Current model
              <select
                value={workload.model}
                onChange={(event) =>
                  updateWorkload(
                    workload.id,
                    'model',
                    event.target.value,
                  )
                }
              >
                {getModels(workload.provider).map((model) => (
                  <option key={model.id} value={model.name}>
                    {model.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              Requests per month
              <input
                type="number"
                min="0"
                value={workload.requests}
                onChange={(event) =>
                  updateWorkload(
                    workload.id,
                    'requests',
                    Number(event.target.value),
                  )
                }
              />
            </label>

            <label className="field">
              Average input tokens per request
              <input
                type="number"
                min="0"
                value={workload.inputTokens}
                onChange={(event) =>
                  updateWorkload(
                    workload.id,
                    'inputTokens',
                    Number(event.target.value),
                  )
                }
              />
            </label>

            <label className="field">
              Average output tokens per request
              <input
                type="number"
                min="0"
                value={workload.outputTokens}
                onChange={(event) =>
                  updateWorkload(
                    workload.id,
                    'outputTokens',
                    Number(event.target.value),
                  )
                }
              />
            </label>

            <label className="field">
              Task type
              <select
                value={workload.task}
                onChange={(event) =>
                  updateWorkload(workload.id, 'task', event.target.value)
                }
              >
                <option value="chat">Chat</option>
                <option value="classification">
                  Classification / extraction
                </option>
                <option value="summarisation">Summarisation</option>
                <option value="code">Code generation</option>
                <option value="rag">RAG / Q&A</option>
                <option value="agentic">Agentic / multi-step</option>
              </select>
            </label>

            <label className="field">
              Quality requirement
              <select
                value={workload.quality}
                onChange={(event) =>
                  updateWorkload(workload.id, 'quality', event.target.value)
                }
              >
                <option value="frontier">Must stay frontier</option>
                <option value="good-enough">Good enough is fine</option>
                <option value="cheapest">Cheapest that works</option>
              </select>
            </label>

            <label className="field">
              Repeated input prefix: {workload.cacheShare}%
              <input
                type="range"
                min="0"
                max="100"
                value={workload.cacheShare}
                onChange={(event) =>
                  updateWorkload(
                    workload.id,
                    'cacheShare',
                    Number(event.target.value),
                  )
                }
              />
              <span className="field-help">
                Shared system prompt or context that could be cached.
              </span>
            </label>

            <label className="field">
              Requests that can wait 24 hours: {workload.batchShare}%
              <input
                type="range"
                min="0"
                max="100"
                value={workload.batchShare}
                onChange={(event) =>
                  updateWorkload(
                    workload.id,
                    'batchShare',
                    Number(event.target.value),
                  )
                }
              />
              <span className="field-help">
                Traffic eligible for batch pricing.
              </span>
            </label>
          </div>
        </article>
      ))}

      <button
        type="button"
        className="add-workload-button"
        onClick={addWorkload}
      >
        + Add another workload
      </button>

      <button
        type="button"
        className="primary-button analyze-button"
        onClick={handleAnalyze}
      >
        Analyze workloads →
      </button>

      {analysisResults && (
        <div className="analysis-results">
          <span className="section-eyebrow">YOUR COST REPORT</span>
          <h2>AI spend optimization summary</h2>
          <p className="field-help">
            Based on {analysisResults.length} workload
            {analysisResults.length === 1 ? '' : 's'} and the usage
            assumptions above.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '14px',
              margin: '22px 0',
            }}
          >
            <div
              style={{
                padding: '20px',
                border: '1px solid #dbe3ee',
                borderRadius: '14px',
                background: '#ffffff',
              }}
            >
              <p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>
                Current monthly spend
              </p>
              <h3 style={{ margin: '8px 0 0', fontSize: '25px' }}>
                {formatCurrency(totalCurrentCost)}
              </h3>
            </div>

            <div
              style={{
                padding: '20px',
                border: '1px solid #dbe3ee',
                borderRadius: '14px',
                background: '#ffffff',
              }}
            >
              <p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>
                Optimized monthly spend
              </p>
              <h3 style={{ margin: '8px 0 0', fontSize: '25px' }}>
                {formatCurrency(totalOptimizedCost)}
              </h3>
            </div>

            <div
              style={{
                padding: '20px',
                border: '1px solid #dbe3ee',
                borderRadius: '14px',
                background: '#ffffff',
              }}
            >
              <p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>
                Estimated monthly savings
              </p>
              <h3
                style={{
                  margin: '8px 0 0',
                  fontSize: '25px',
                  color: totalSavings >= 0 ? '#15803d' : '#b45309',
                }}
              >
                {formatCurrency(totalSavings)}
              </h3>
              <p
                style={{
                  margin: '5px 0 0',
                  color: '#64748b',
                  fontSize: '12px',
                }}
              >
                {totalCurrentCost > 0
                  ? `${((totalSavings / totalCurrentCost) * 100).toFixed(1)}% lower spend`
                  : 'No baseline spend'}
              </p>
            </div>

            <div
              style={{
                padding: '20px',
                border: '1px solid #dbe3ee',
                borderRadius: '14px',
                background: '#ffffff',
              }}
            >
              <p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>
                Potential annual savings
              </p>
              <h3 style={{ margin: '8px 0 0', fontSize: '25px' }}>
                {formatCurrency(totalSavings * 12)}
              </h3>
              <p
                style={{
                  margin: '5px 0 0',
                  color: '#64748b',
                  fontSize: '12px',
                }}
              >
                Monthly estimate × 12
              </p>
            </div>
          </div>

          {/* Share report controls */}
          <div
            style={{
              padding: '20px',
              border: '1px solid #dbe3ee',
              borderRadius: '14px',
              background: '#ffffff',
              marginBottom: '22px',
            }}
          >
            <h3 style={{ marginTop: 0 }}>Share this report</h3>
            <p className="field-help">
              Generate a link that lets someone open these workload
              details and run the analysis.
            </p>

            <button
              type="button"
              className="primary-button"
              onClick={handleShareReport}
            >
              Generate shareable link
            </button>

            {shareUrl && (
              <div style={{ marginTop: '14px' }}>
                <label className="field">
                  Shareable report URL
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    onFocus={(event) => event.target.select()}
                  />
                </label>

                <button
                  type="button"
                  className="add-workload-button"
                  onClick={handleCopyShareUrl}
                >
                  Copy link
                </button>
              </div>
            )}

            {shareMessage && (
              <p className="field-help" role="status">
                {shareMessage}
              </p>
            )}
          </div>

          <article
            style={{
              padding: '20px',
              border: '1px solid #dbe3ee',
              borderRadius: '14px',
              background: '#ffffff',
              marginBottom: '22px',
            }}
          >
            <h3 style={{ marginTop: 0 }}>Monthly spend comparison</h3>

            <div style={{ display: 'grid', gap: '14px' }}>
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '12px',
                    marginBottom: '6px',
                  }}
                >
                  <span>Current spend</span>
                  <strong>{formatCurrency(totalCurrentCost)}</strong>
                </div>

                <div
                  style={{
                    height: '12px',
                    background: '#e8edf5',
                    borderRadius: '20px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: '100%',
                      background: '#64748b',
                      borderRadius: '20px',
                    }}
                  />
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '12px',
                    marginBottom: '6px',
                  }}
                >
                  <span>Optimized spend</span>
                  <strong>{formatCurrency(totalOptimizedCost)}</strong>
                </div>

                <div
                  style={{
                    height: '12px',
                    background: '#e8edf5',
                    borderRadius: '20px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${
                        totalCurrentCost > 0
                          ? Math.max(
                              0,
                              Math.min(
                                100,
                                (totalOptimizedCost / totalCurrentCost) * 100,
                              ),
                            )
                          : 0
                      }%`,
                      background: '#2563eb',
                      borderRadius: '20px',
                    }}
                  />
                </div>
              </div>
            </div>

            <h4 style={{ margin: '22px 0 12px' }}>
              Where the estimated savings come from
            </h4>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '14px',
              }}
            >
              <div>
                <span className="field-help">Batch pricing impact</span>
                <h3 style={{ margin: '5px 0' }}>
                  {formatCurrency(totalBatchSavings)}
                </h3>
              </div>

              <div>
                <span className="field-help">Caching impact</span>
                <h3 style={{ margin: '5px 0' }}>
                  {formatCurrency(totalCachingSavings)}
                </h3>
              </div>

              <div>
                <span className="field-help">
                  Committed-use discount (20%)
                </span>
                <h3 style={{ margin: '5px 0' }}>
                  {formatCurrency(totalDiscount)}
                </h3>
              </div>

              <div>
                <span className="field-help">Total estimated savings</span>
                <h3
                  style={{
                    margin: '5px 0',
                    color: totalSavings >= 0 ? '#15803d' : '#b45309',
                  }}
                >
                  {formatCurrency(totalSavings)}
                </h3>
              </div>
            </div>

            <p className="field-help" style={{ marginBottom: 0 }}>
              Batch-eligible traffic is separated first. Caching applies
              only to the remaining normal traffic. The illustrative 20%
              Meterline committed-use discount is applied once after
              usage optimizations. Negative impacts are shown as costs
              rather than being presented as savings.
            </p>
          </article>

          {totalSavings > 1000 && (
            <div
              style={{
                padding: '16px 18px',
                borderRadius: '12px',
                background: '#eff6ff',
                border: '1px solid #bfdbfe',
                marginBottom: '22px',
              }}
            >
              <strong>Worth a closer look: </strong>
              Your estimated monthly savings exceed $1,000.
              The workload-level recommendations below show potential
              optimization opportunities.
            </div>
          )}

          {analysisResults.map((result, index) => (
            <article
              className="workload-card"
              key={`${result.workloadName}-${index}`}
            >
              <span className="workload-number">
                WORKLOAD {String(index + 1).padStart(2, '0')}
              </span>

              <h3>{result.workloadName}</h3>
              <p>
                {result.provider} · {result.model}
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: '10px',
                  margin: '16px 0',
                }}
              >
                <div>
                  <span className="field-help">Current</span>
                  <h3 style={{ margin: '4px 0' }}>
                    {formatCurrency(result.currentCost)}
                  </h3>
                </div>

                <div>
                  <span className="field-help">Optimized</span>
                  <h3 style={{ margin: '4px 0' }}>
                    {formatCurrency(result.optimized.totalCost)}
                  </h3>
                </div>

                <div>
                  <span className="field-help">Monthly difference</span>
                  <h3
                    style={{
                      margin: '4px 0',
                      color: result.savings >= 0 ? '#15803d' : '#b45309',
                    }}
                  >
                    {formatCurrency(result.savings)}
                  </h3>
                </div>
              </div>

              <details style={{ margin: '16px 0' }}>
                <summary
                  style={{ cursor: 'pointer', fontWeight: 600 }}
                >
                  View detailed cost breakdown
                </summary>

                <div style={{ paddingTop: '12px' }}>
                  <p>
                    Batch pricing impact:{' '}
                    {formatCurrency(result.savingsBreakdown.batchSavings)}
                  </p>
                  <p>
                    Caching impact:{' '}
                    {formatCurrency(result.savingsBreakdown.cachingSavings)}
                  </p>
                  <p>
                    Standard input cost:{' '}
                    {formatCurrency(result.optimized.inputCost)}
                  </p>
                  <p>
                    Cached input cost:{' '}
                    {formatCurrency(result.optimized.cachedInputCost)}
                  </p>
                  <p>
                    Standard output cost:{' '}
                    {formatCurrency(result.optimized.outputCost)}
                  </p>
                  <p>
                    Batch cost:{' '}
                    {formatCurrency(result.optimized.batchCost)}
                  </p>
                  <p>
                    Cost before committed-use discount:{' '}
                    {formatCurrency(
                      result.optimized.totalBeforeCommittedDiscount,
                    )}
                  </p>
                  <p>
                    Meterline committed-use discount (20%): -
                    {formatCurrency(
                      result.optimized.committedUseDiscount,
                    )}
                  </p>
                  <strong>
                    Final optimized cost:{' '}
                    {formatCurrency(result.optimized.totalCost)}
                  </strong>
                </div>
              </details>

              <div className="recommendation-section">
                <h3>Recommended model alternatives</h3>

                <p className="field-help">
                  Models are filtered by your selected task and quality
                  requirement, then ranked by estimated monthly price.
                  The same 20% committed-use discount is included.
                </p>

                {result.recommendations.length > 0 ? (
                  result.recommendations.map(
                    (recommendation, recommendationIndex) => (
                      <div
                        className="recommendation-card"
                        key={recommendation.modelId}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '10px',
                            flexWrap: 'wrap',
                          }}
                        >
                          <h4 style={{ margin: 0 }}>
                            {recommendationIndex + 1}.{' '}
                            {recommendation.modelName}
                          </h4>

                          <strong>
                            {formatCurrency(recommendation.monthlyCost)}/mo
                          </strong>
                        </div>

                        <p>
                          {recommendation.provider} · Quality:{' '}
                          <strong>{recommendation.quality}</strong>
                        </p>

                        <p>{recommendation.reasoning}</p>

                        <p>
                          {recommendation.monthlySavings >= 0
                            ? 'Potential savings: '
                            : 'Additional cost: '}
                          <strong>
                            {formatCurrency(
                              Math.abs(recommendation.monthlySavings),
                            )}
                          </strong>{' '}
                          ({recommendation.savingsPercentage.toFixed(1)}%
                          difference)
                        </p>
                      </div>
                    ),
                  )
                ) : (
                  <p>
                    No alternative models match this task and quality
                    requirement in the current catalogue.
                  </p>
                )}
              </div>
            </article>
          ))}

          <p className="field-help">
            Important: estimates currently use temporary pricing and
            model-tier datasets. Quality classifications are placeholders
            and have not yet been verified against independent benchmarks.
            Batch traffic is separated first; caching applies only to the
            remaining normal traffic. The 20% committed-use discount is an
            illustrative Meterline assumption, not a verified provider
            discount. Provider-specific eligibility and pricing rules must
            be verified before production use.
          </p>
        </div>
      )}
    </section>
  )
}

export default WorkloadForm
