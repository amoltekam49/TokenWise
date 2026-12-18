
import { useState } from 'react'
import { parseWorkload } from './workloadParser'

type WorkloadIntakeProps = {
  onAddWorkload: (workload: {
    name: string
    requests: number
    inputTokens: number
    outputTokens: number
    task: string
  }) => void
}

function WorkloadIntake({ onAddWorkload }: WorkloadIntakeProps) {
  const [description, setDescription] = useState('')
  const [parsed, setParsed] = useState<ReturnType<typeof parseWorkload> | null>(null)
  const [error, setError] = useState('')

  const handleParse = () => {
    setError('')
    setParsed(null)

    if (description.trim().length < 15) {
      setError('Please enter at least 15 characters describing your workload.')
      return
    }

    const result = parseWorkload(description)

    if (!result.name) {
      setError('Could not identify a workload name. Please enter one below.')
    }

    setParsed(result)
  }

  const updateParsedField = (
    field: 'name' | 'requests' | 'inputTokens' | 'outputTokens',
    value: string,
  ) => {
    if (!parsed) return

    setParsed({
      ...parsed,
      [field]:
        field === 'name'
          ? value
          : value === ''
            ? null
            : Number(value),
    })
  }

  const handleAdd = () => {
    if (!parsed) return

    const requests = parsed.requests
    const inputTokens = parsed.inputTokens
    const outputTokens = parsed.outputTokens

    if (!parsed.name.trim()) {
      setError('Please enter a workload name.')
      return
    }

    if (
      requests === null ||
      !Number.isSafeInteger(requests) ||
      requests <= 0
    ) {
      setError('Monthly requests must be a positive whole number.')
      return
    }

    if (
      inputTokens === null ||
      !Number.isSafeInteger(inputTokens) ||
      inputTokens < 0
    ) {
      setError('Input tokens must be a non-negative whole number.')
      return
    }

    if (
      outputTokens === null ||
      !Number.isSafeInteger(outputTokens) ||
      outputTokens < 0
    ) {
      setError('Output tokens must be a non-negative whole number.')
      return
    }

    onAddWorkload({
      name: parsed.name.trim(),
      requests,
      inputTokens,
      outputTokens,
      task: parsed.task,
    })

    setDescription('')
    setParsed(null)
    setError('')
  }

  return (
    <article className="workload-card">
      <div className="workload-card-header">
        <div>
          <span className="workload-number">FREE WORKLOAD INTAKE</span>
          <h3>Describe your AI workload</h3>
        </div>
      </div>

      <p className="field-help">
        Describe your usage in plain English. TokenWise will extract
        the workload details locally without using a paid AI API.
      </p>

      <label className="field">
        Workload description
        <textarea
          rows={4}
          value={description}
          onChange={(event) => {
            setDescription(event.target.value)
            setParsed(null)
            setError('')
          }}
          placeholder="Example: I run a customer support chatbot with 50000 monthly requests, 1500 input tokens and 500 output tokens per request."
        />
      </label>

      <button
        type="button"
        className="add-workload-button"
        onClick={handleParse}
      >
        Extract workload details
      </button>

      {error && (
        <p role="alert" style={{ color: '#b91c1c' }}>
          {error}
        </p>
      )}

      {parsed && (
        <div style={{ marginTop: '20px' }}>
          <h4>Review extracted details</h4>

          <p className="field-help">
            Check the values before adding this workload. You can
            correct anything the parser could not identify.
          </p>

          <div className="form-grid">
            <label className="field full-width">
              Workload name
              <input
                value={parsed.name}
                onChange={(event) =>
                  updateParsedField('name', event.target.value)
                }
                placeholder="e.g. Customer support chatbot"
              />
            </label>

            <label className="field">
              Requests per month
              <input
                type="number"
                min="1"
                step="1"
                value={parsed.requests ?? ''}
                onChange={(event) =>
                  updateParsedField('requests', event.target.value)
                }
                placeholder="e.g. 50000"
              />
            </label>

            <label className="field">
              Average input tokens
              <input
                type="number"
                min="0"
                step="1"
                value={parsed.inputTokens ?? ''}
                onChange={(event) =>
                  updateParsedField('inputTokens', event.target.value)
                }
                placeholder="e.g. 1500"
              />
            </label>

            <label className="field">
              Average output tokens
              <input
                type="number"
                min="0"
                step="1"
                value={parsed.outputTokens ?? ''}
                onChange={(event) =>
                  updateParsedField('outputTokens', event.target.value)
                }
                placeholder="e.g. 500"
              />
            </label>

            <label className="field">
              Task type
              <select
                value={parsed.task}
                onChange={(event) =>
                  setParsed({ ...parsed, task: event.target.value })
                }
              >
                <option value="chat">Chat</option>
                <option value="classification">Classification / extraction</option>
                <option value="summarisation">Summarisation</option>
                <option value="code">Code generation</option>
                <option value="rag">RAG / Q&A</option>
                <option value="agentic">Agentic / multi-step</option>
              </select>
            </label>
          </div>

          {parsed.missingFields.length > 0 && (
            <p className="field-help">
              Some values were not detected. Please complete the
              missing fields before adding the workload.
            </p>
          )}

          <button
            type="button"
            className="primary-button"
            onClick={handleAdd}
          >
            Add workload to analysis
          </button>
        </div>
      )}
    </article>
  )
}

export default WorkloadIntake
