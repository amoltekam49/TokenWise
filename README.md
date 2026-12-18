
# TokenWise – LLM Cost Optimizer

TokenWise is a web application that helps teams estimate their Large Language Model (LLM) API costs and discover potentially more cost-effective model alternatives.

The goal is to make AI infrastructure spending easier to understand and optimize without unnecessarily compromising workload quality requirements.

## Features

- **Workload Analysis:** Enter monthly requests, average input tokens, average output tokens, provider, and model.
- **Multi-Provider Catalogue:** Compare models from OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Groq.
- **Cost Estimation:** Calculate estimated monthly and annual model spending.
- **Model Recommendations:** Find lower-cost alternatives based on workload type and quality requirements.
- **Caching and Batch Pricing:** Account for eligible cached-input and batch-processing rates when configured.
- **Savings Analysis:** Compare current and estimated optimized spending.
- **Workload Persistence:** Save workload information using browser LocalStorage.
- **Automated Tests:** Validate calculation logic, recommendations, and model catalogue integrity.

## Technology Stack

- React
- TypeScript
- Vite
- CSS
- Vitest
- LocalStorage

## Project Structure

```text
TokenWise/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── WorkloadForm.tsx
│   │   ├── data/
│   │   │   ├── modelPricing.ts
│   │   │   ├── modelTiers.ts
│   │   │   └── modelCatalogue.test.ts
│   │   ├── utils/
│   │   │   ├── costCalculator.ts
│   │   │   ├── costCalculator.test.ts
│   │   │   ├── modelRecommender.ts
│   │   │   └── modelRecommender.test.ts
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── PRICING_SOURCES.md
├── MODEL_TIERS.md
├── PROMPTS.md
├── ARCHITECTURE.md
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the frontend:

```bash
cd TokenWise/frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Running Tests

Run the automated test suite:

```bash
npm test
```

Run the production build:

```bash
npm run build
```

## How It Works

1. Add an AI workload.
2. Select the current provider and model.
3. Enter monthly request volume and average token usage.
4. Choose the workload type and quality requirement.
5. Configure eligible caching and batch traffic.
6. Analyze estimated costs.
7. Review model recommendations and potential savings.

## Pricing Methodology

TokenWise uses a configured pricing catalogue rather than fetching live prices.

The cost engine calculates estimates using the configured model rates and workload assumptions. Pricing can change, so the catalogue should be verified against official provider documentation before production use.

See [PRICING_SOURCES.md](PRICING_SOURCES.md) for provider references.

See [MODEL_TIERS.md](MODEL_TIERS.md) for recommendation classifications.

## Documentation

- [Architecture](ARCHITECTURE.md)
- [Pricing Sources](PRICING_SOURCES.md)
- [Model Tiers](MODEL_TIERS.md)
- [AI Prompts](PROMPTS.md)

## Current Limitations

This is an MVP focused on frontend functionality and deterministic cost calculations.

The following features are not yet implemented:

- Backend API and cloud database.
- User authentication.
- AI-powered natural-language workload parsing.
- Lead capture and email notifications.
- Public shareable reports.
- Live pricing synchronization.
- Production deployment and monitoring.

## Future Improvements

- Integrate an AI workload parser with structured validation.
- Add a secure backend and database.
- Implement lead capture and email delivery.
- Support shareable optimization reports.
- Improve model recommendations using benchmark data.
- Automate pricing verification and updates.
- Add CI/CD and production monitoring.

## AI Assistance Disclosure

AI tools were used to assist with development, debugging, testing guidance, and documentation. The implementation and final validation should be reviewed by the project author.

## Project Status

The current version provides a working frontend MVP with workload analysis, deterministic cost calculations, model recommendations, browser persistence, and automated tests.

Further backend and production features remain planned.
