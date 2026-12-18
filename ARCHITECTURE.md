
# TokenWise Architecture

## 1. Project Overview

TokenWise is an LLM cost optimization tool that helps users estimate their monthly AI model spending and identify potentially cheaper alternatives.

The application uses a React and TypeScript frontend with a deterministic cost calculation and model recommendation engine.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Vite | Development server and build tool |
| CSS | Application styling |
| Vitest | Unit testing |
| LocalStorage | Saving workload data in the browser |

## 3. High-Level Architecture

```text
                 USER
                   |
                   v
             React Frontend
                   |
                   v
              Workload Form
                   |
          +--------+--------+
          |                 |
          v                 v
    Pricing Catalogue   Workload Data
          |                 |
          +--------+--------+
                   |
                   v
             Cost Calculator
                   |
                   v
            Model Recommender
                   |
                   v
             Results Dashboard
                   |
                   v
          Cost and Savings Display
```

## 4. Frontend Structure

The frontend is located in:

`frontend/`

Important application files:

| File | Responsibility |
|---|---|
| `src/App.tsx` | Main application component |
| `src/App.css` | Main application styles |
| `src/index.css` | Global styles |
| `src/components/WorkloadForm.tsx` | Workload input and analysis interface |
| `src/data/modelPricing.ts` | Model pricing catalogue |
| `src/data/modelTiers.ts` | Model quality and task classifications |
| `src/utils/costCalculator.ts` | Cost calculation logic |
| `src/utils/modelRecommender.ts` | Model recommendation logic |

## 5. Cost Calculation Flow

The cost calculator receives workload information and model pricing.

It estimates:

- Monthly input token usage.
- Monthly output token usage.
- Normal input and output costs.
- Eligible cached-input costs.
- Eligible batch-processing costs.
- Committed-use discount.
- Total estimated monthly cost.

The calculation engine is deterministic. The same valid input and catalogue values should produce the same result.

## 6. Recommendation Flow

The recommendation engine:

1. Reads the current workload.
2. Identifies the current model.
3. Checks the requested task type and quality tier.
4. Filters eligible alternative models.
5. Calculates estimated costs.
6. Applies consistent discount assumptions.
7. Sorts alternatives by estimated cost.
8. Returns recommendations and estimated savings.

## 7. Data Persistence

Workload information is stored in browser LocalStorage using the key:

`tokenwise-workloads`

This allows users to retain workload information across browser reloads on the same browser and device.

LocalStorage is not a shared cloud database. Data is not automatically synchronized across devices.

## 8. Testing Architecture

Vitest is used for automated testing.

Current test files:

- `src/utils/costCalculator.test.ts`
- `src/utils/modelRecommender.test.ts`
- `src/data/modelCatalogue.test.ts`

Tests cover calculation behaviour, recommendation logic, and catalogue integrity.

## 9. Future Architecture

Potential production improvements include:

- Backend API for secure operations.
- Database for lead and workload storage.
- AI-based natural-language workload extraction.
- User authentication.
- Public shareable cost reports.
- Automated pricing refresh and verification.
- CI/CD deployment pipeline.
- Monitoring and error tracking.

## 10. Current Limitations

The current version is a frontend MVP.

It does not yet include:

- Production backend.
- Cloud database.
- User authentication.
- AI parsing integration.
- Lead capture and email delivery.
- Public report sharing.
- Live provider pricing synchronization.

These features require additional implementation before a production launch.

