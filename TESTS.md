
# TokenWise Testing Documentation

## 1. Overview

TokenWise uses Vitest for automated testing of its cost calculation engine, model recommendation engine, and model catalogue.

The goal is to ensure that calculations are predictable, recommendations follow configured rules, and catalogue data remains consistent.

## 2. Test Environment

- Testing framework: Vitest
- Language: TypeScript
- Application: React + Vite
- Test location: `frontend/src/`

## 3. Current Test Results

The current automated test suite has 27 passing tests across three test files.

| Test File | Tests |
|---|---:|
| `costCalculator.test.ts` | 12 |
| `modelRecommender.test.ts` | 8 |
| `modelCatalogue.test.ts` | 7 |
| **Total** | **27** |

## 4. Cost Calculator Tests

The cost calculator tests cover:

1. Basic input and output token cost calculation.
2. Monthly request volume calculations.
3. Combined input and output costs.
4. Cached-input pricing.
5. Batch-processing pricing.
6. Handling workloads with no eligible cache traffic.
7. Handling workloads with no eligible batch traffic.
8. Applying committed-use discounts.
9. Applying discounts consistently.
10. Avoiding cache and batch double-counting.
11. Validating invalid workload values.
12. Handling missing or unsupported pricing information.

## 5. Model Recommendation Tests

The recommendation tests cover:

1. Finding eligible alternative models.
2. Filtering models by task type.
3. Respecting the requested quality tier.
4. Comparing estimated model costs.
5. Sorting recommendations by estimated cost.
6. Calculating potential savings.
7. Applying committed-use discounts consistently.
8. Handling cases where no eligible alternatives exist.

## 6. Model Catalogue Tests

The catalogue tests cover:

1. Presence of all six configured providers.
2. Unique model identifiers.
3. Valid pricing values.
4. Valid pricing source URLs.
5. Valid pricing check dates.
6. Consistency between pricing and model-tier records.
7. Prevention of missing or duplicate model classifications.

## 7. Running Tests

Navigate to the frontend directory:

```bash
cd frontend
```

Run all tests:

```bash
npm test
```

Run the production build:

```bash
npm run build
```

## 8. Test Limitations

The current suite focuses on deterministic unit tests.

It does not yet provide:

- End-to-end browser testing.
- Automated accessibility testing.
- Load and performance testing.
- Backend API integration testing.
- Database integration testing.
- AI extraction validation tests, because AI parsing is not implemented.

## 9. Future Testing Improvements

Future improvements include:

- Adding browser-based tests using Playwright.
- Testing workload persistence across reloads.
- Testing responsive layouts.
- Testing form validation and error messages.
- Adding AI output schema validation tests.
- Adding backend and database integration tests.
- Testing performance with large workload catalogues.
