# TokenWise - LLM Cost Optimizer

TokenWise is a web application that helps teams estimate their Large Language Model (LLM) API costs, compare model pricing, and discover potentially more cost-effective alternatives.

The goal is to make AI infrastructure spending easier to understand and optimize without unnecessarily compromising workload quality requirements.

## Features

- **Workload Analysis:** Enter monthly requests, average input tokens, average output tokens, provider, and model.
- **Cost Calculation:** Estimate monthly LLM spending based on workload usage and model pricing.
- **Model Recommendations:** Compare alternative models based on task and quality requirements.
- **Natural-Language Workload Intake:** Describe a workload in plain English and automatically extract supported usage details.
- **Multiple Workloads:** Add and analyze multiple workloads.
- **Shareable Reports:** Generate a URL containing workload inputs that can be shared with others.
- **Lead Capture:** Collect email, company, role, and monthly AI spending information.
- **Responsive Interface:** Use the application on desktop and mobile devices.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- CSS

### Backend and Services
- Supabase for lead data storage
- Supabase Edge Functions for server-side functionality
- Resend for email notifications

### Testing and Development
- Vitest
- ESLint
- Git and GitHub
- Vercel

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/amoltekam49/TokenWise.git
```

Navigate to the frontend directory:

```bash
cd TokenWise/frontend
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file inside the `frontend` directory.

Configure the following variables using your own Supabase project credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Never commit private keys, API secrets, or other sensitive credentials to GitHub.

### Run the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## Available Scripts

Run these commands from the `frontend` directory.

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run automated tests |
| `npm run preview` | Preview the production build |

## Project Structure

```text
TokenWise/
|
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |-- data/
|   |   |-- utils/
|   |   |-- lib/
|   |   |-- App.tsx
|   |   |-- main.tsx
|   |
|   |-- public/
|   |-- package.json
|   |-- vite.config.ts
|
|-- README.md
|-- ARCHITECTURE.md
|-- BUILD_LOG.md
|-- MODEL_TIERS.md
|-- PRICING_SOURCES.md
|-- TESTS.md
```

## Pricing and Estimates

TokenWise uses a local model pricing catalogue to estimate costs and compare alternatives.

Actual API costs may vary depending on provider pricing, model versions, usage patterns, discounts, and other billing conditions.

Always verify current prices with the relevant provider before making purchasing or infrastructure decisions.

## Deployment

The frontend is configured for deployment through Vercel.

The production build command is:

```bash
npm run build
```

The Vite output directory is:

```text
dist
```

Configure the required environment variables in your deployment platform before deploying.

## Project Status

The application includes workload analysis, model recommendations, natural-language workload intake, shareable report links, and lead capture.

The project has automated tests and a production deployment.

Some pricing and model-quality classifications are estimates and should be validated against current provider documentation and workload benchmarks.

## License

This project is developed as a portfolio and demonstration project.