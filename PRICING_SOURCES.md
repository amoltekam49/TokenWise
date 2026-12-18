
# Pricing Sources

## Purpose

This document records the official provider pricing pages used as references for TokenWise's model catalogue.

TokenWise uses a static pricing snapshot so that cost calculations remain deterministic and reproducible. Prices are not fetched live from provider websites.

## Pricing Verification Policy

- Pricing is expressed in USD per 1 million tokens.
- Input and output prices are recorded separately.
- Cached-input and batch prices are included only where the model catalogue provides them.
- Provider prices can change. A date in the catalogue indicates the recorded check date, not a guarantee that the price remains current.
- Before a production release, every model name, price, cache rate, and batch rate must be checked against its provider's official documentation.
- If a provider does not publish a separate cache or batch rate for a model, TokenWise must not assume one.

## Official Provider Sources

| Provider | Official pricing or model documentation |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://docs.mistral.ai/inference/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ |
| Groq | https://console.groq.com/docs/models |

## Catalogue Snapshot

The application currently contains model pricing records for six providers:

1. OpenAI
2. Anthropic
3. Google Gemini
4. Mistral
5. DeepSeek
6. Groq

The model catalogue is maintained in:

`frontend/src/data/modelPricing.ts`

Model quality and task suitability classifications are maintained separately in:

`frontend/src/data/modelTiers.ts`

The catalogue integrity tests are maintained in:

`frontend/src/data/modelCatalogue.test.ts`

## Pricing Assumptions

- All token prices are interpreted as USD per million tokens by the cost calculator.
- Monthly request volume and average input/output tokens determine estimated usage.
- Cache savings apply only to the eligible cached-input portion of normal traffic.
- Batch savings apply only to traffic marked as batch eligible and only when the model has batch pricing configured.
- Cache and batch discounts must not be applied to the same traffic portion.
- The committed-use discount is applied consistently to current and recommended model costs.
- Calculations use the configured catalogue values and do not claim to represent a provider's live invoice.

## Updating Pricing

When updating a model's pricing:

1. Open the provider's official pricing page.
2. Verify the exact model name and pricing unit.
3. Verify input and output prices separately.
4. Verify cached-input and batch rates, if available.
5. Update the corresponding record in `modelPricing.ts`.
6. Update the `pricingChecked` date.
7. Run the catalogue and cost-calculator tests.
8. Run the production build.
9. Record important changes in `BUILD_LOG.md`.

## Limitations

This is a planning and estimation tool, not a billing system.

Provider pricing may vary by region, model version, context length, usage tier, service level, and other conditions. The static catalogue may become outdated between updates.

The current catalogue values should be independently rechecked against the official sources before presenting them as verified live pricing.
