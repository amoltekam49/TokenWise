# TokenWise Frontend

This directory contains the React and TypeScript frontend for TokenWise, an LLM cost optimization application.

For the complete project overview, features, architecture, and setup instructions, see the [main README](../README.md).

## Technology Stack

- React
- TypeScript
- Vite
- CSS
- Supabase

## Prerequisites

- Node.js
- npm

## Installation

From this directory, install the dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env.local` file in this directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Use your own Supabase credentials. Never commit private keys or API secrets.

## Development

Start the development server:

```bash
npm run dev
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Compile TypeScript and create a production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run automated tests |
| `npm run preview` | Preview the production build |

## Build Output

Vite generates the production build in the `dist/` directory.

## Testing

The project currently has 27 automated tests across 3 test files.

Run tests using:

```bash
npm run test
```