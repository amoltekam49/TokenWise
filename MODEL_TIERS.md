
# Model Tiers and Task Suitability

## Purpose

TokenWise classifies language models by their intended quality tier and suitability for different workloads.

The goal is to help users compare models based on cost while respecting their workload requirements.

## Quality Tiers

TokenWise currently uses three quality tiers.

| Tier | Meaning |
|---|---|
| Frontier | Intended for complex tasks that may require stronger reasoning, coding, or multi-step capabilities. |
| Good Enough | Intended for common production workloads where a balance of quality and cost is important. |
| Cheapest | Intended for cost-sensitive workloads where a smaller or lower-cost model may be sufficient. |

These classifications are heuristic product assumptions. They are not guarantees of model performance.

## Supported Workload Types

| Workload | Description |
|---|---|
| Chat | General conversational applications and assistants. |
| Classification | Categorising, tagging, and extracting structured information. |
| Summarisation | Condensing long text into shorter summaries. |
| Code | Code generation, explanation, and programming assistance. |
| RAG | Question answering using retrieved documents or external context. |
| Agentic | Multi-step tasks involving planning, tool usage, and execution. |

## Model Catalogue

Model quality and task suitability are maintained in:

`frontend/src/data/modelTiers.ts`

Pricing information is maintained separately in:

`frontend/src/data/modelPricing.ts`

Keeping these records separate makes it easier to update pricing without unintentionally changing recommendation logic.

## Recommendation Method

The recommendation engine:

1. Reads the user's selected workload and current model.
2. Calculates the estimated cost of the current model.
3. Filters alternative models according to the selected quality tier and workload type.
4. Calculates the estimated cost of eligible alternatives.
5. Applies the same committed-use discount assumptions to current and alternative costs.
6. Sorts eligible alternatives by estimated cost.
7. Presents lower-cost options with their estimated savings.

The recommendation engine does not claim that the cheapest model produces identical output quality.

## Quality and Benchmark Limitations

Model performance can vary depending on:

- Prompt quality and structure.
- Input length and context complexity.
- Required output format.
- Reasoning difficulty.
- Tool usage and integrations.
- Evaluation dataset and benchmark methodology.

TokenWise's current tier assignments are heuristic classifications rather than benchmark-derived rankings.

Before production use, classifications should be reviewed using reliable provider documentation and independent benchmarks relevant to each workload.

## Future Improvements

Potential improvements include:

- Adding benchmark scores for coding, reasoning, classification, and summarisation.
- Recording benchmark sources and evaluation dates.
- Allowing users to compare quality and latency alongside cost.
- Adding minimum quality thresholds for recommendations.
- Collecting user feedback on recommended models.
- Updating classifications as model capabilities change.

## Disclaimer

TokenWise provides estimated model recommendations based on configured pricing and heuristic workload classifications.

Users should evaluate recommended models with their own prompts and datasets before switching production workloads.
