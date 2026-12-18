
# TokenWise – Project Retrospective

## 1. What Went Well?

One of the most successful parts of this project was building the deterministic cost calculation engine.

Instead of relying on AI to estimate costs, TokenWise uses structured workload information and configured model pricing. This makes the calculations predictable and easier to test.

The project also benefited from separating pricing data, model classifications, cost calculations, and recommendation logic into different files.

Another positive outcome was expanding the model catalogue to six providers and creating automated tests for important calculation and data-integrity rules.

## 2. What Was Challenging?

One challenge was handling different pricing structures across providers.

Some models support cached-input pricing or batch-processing discounts, while others do not. The calculation engine needed to account for these differences without applying discounts incorrectly or counting the same traffic twice.

Another challenge was implementing model recommendations. Selecting the cheapest model alone is not enough because different workloads have different quality requirements.

The project also required balancing application development with documentation and testing within a limited timeline.

## 3. What Would I Improve?

I would improve the project by introducing a backend API and database to support secure lead storage and shareable reports.

I would also implement automated pricing verification because model pricing changes over time.

The recommendation engine could become more accurate by using independent benchmark data for coding, reasoning, classification, and other workloads.

Finally, I would add end-to-end browser tests to verify the complete user journey.

## 4. What Did I Learn?

This project helped me understand how to break a product into smaller modules instead of writing all the logic inside one component.

I gained practical experience with React, TypeScript, data modelling, deterministic calculations, unit testing, and documentation.

I also learned that financial estimates require careful assumptions and validation. A cost calculator should clearly explain its pricing data and calculation methodology.

Another important lesson was that AI does not need to handle every part of an AI-related product. Deterministic logic is often more appropriate for calculations that must be consistent and testable.

## 5. Final Reflection

TokenWise has given me practical experience building a product that combines frontend development, business requirements, data handling, and software testing.

The current MVP demonstrates the core workload analysis, cost estimation, and recommendation workflow.

However, I recognize that the application still needs backend functionality, lead capture, AI parsing, deployment, and further user testing before it can be considered production-ready.

My next priority would be to complete the most valuable missing features and validate the product with real users.
