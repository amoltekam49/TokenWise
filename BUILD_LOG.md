
# TokenWise Build Log

## Project Overview

TokenWise is an LLM cost optimization MVP developed to estimate AI model spending and recommend potentially more cost-effective alternatives.

This log records the implementation progress completed so far.

## Development Entry 1 – Project Setup

**Date:** December 17, 2026

### Work Completed

- Created the TokenWise project.
- Initialized the React and TypeScript frontend using Vite.
- Configured the development environment.
- Created the initial landing page.
- Added the navbar, hero section, feature section, and footer.

### Outcome

The initial frontend application was created and successfully built.

## Development Entry 2 – Workload Analysis

**Date:** December 17, 2026

### Work Completed

- Created the workload analysis interface.
- Added provider and model selection.
- Added monthly request and token usage inputs.
- Implemented workload persistence using browser LocalStorage.
- Added cost and savings result displays.

### Outcome

Users could enter workload information and view estimated cost results.

## Development Entry 3 – Cost Calculation Engine

**Date:** December 17, 2026

### Work Completed

- Implemented deterministic cost calculations.
- Added input and output token cost calculations.
- Added support for eligible cached-input pricing.
- Added support for eligible batch-processing pricing.
- Implemented committed-use discount calculations.
- Added validation and double-counting protections.
- Created cost calculator unit tests.

### Outcome

The application could calculate estimated monthly costs using configured model pricing.

## Development Entry 4 – Model Recommendations

**Date:** December 17, 2026

### Work Completed

- Implemented model recommendation logic.
- Added workload task classifications.
- Added model quality tiers.
- Compared current model costs with eligible alternatives.
- Applied consistent committed-use discount assumptions.
- Created recommendation unit tests.

### Outcome

The application could recommend lower-cost alternatives based on configured workload and quality requirements.

## Development Entry 5 – Provider Catalogue and Testing

**Date:** December 18, 2026

### Work Completed

- Expanded the model catalogue to six providers.
- Added catalogue integrity tests.
- Added checks for duplicate model IDs and missing tier records.
- Added pricing source and date validation.
- Reviewed the provider dropdown in the application.

### Outcome

The automated test suite reached 27 passing tests across three test files.

## Development Entry 6 – Documentation

**Date:** December 18, 2026

### Work Completed

Created the following project documentation:

- README.md
- ARCHITECTURE.md
- PRICING_SOURCES.md
- MODEL_TIERS.md
- PROMPTS.md
- TESTS.md
- BUILD_LOG.md

### Outcome

The project now includes documentation covering its architecture, pricing methodology, model classification, AI extraction design, testing strategy, and development progress.

## Remaining Work

The following features remain planned or require further validation:

- Backend API and database.
- AI-powered natural-language workload extraction.
- Lead capture and email notifications.
- Public shareable reports.
- Live pricing synchronization.
- CI/CD pipeline.
- Production deployment.
- End-to-end testing.
