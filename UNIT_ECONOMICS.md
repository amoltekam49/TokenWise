
# TokenWise – Unit Economics

## 1. Overview

TokenWise is designed as a free LLM cost estimation tool that can help Meterline attract potential customers interested in managing AI infrastructure costs.

The initial business model focuses on generating qualified leads rather than charging users for access to the calculator.

The following analysis is a planning exercise. Actual costs, conversion rates, and revenue must be validated with real usage data.

## 2. Potential Revenue Model

TokenWise could support Meterline's business through:

- Qualified business leads.
- AI infrastructure consulting opportunities.
- LLM cost optimization services.
- Enterprise AI cost management solutions.
- Future premium cost monitoring features.

The free calculator would act as an entry point for potential customers.

## 3. Main Cost Categories

Potential operating costs include:

| Cost Category | Description |
|---|---|
| Hosting | Frontend and backend hosting |
| Database | Storing leads and saved reports |
| AI API | Natural-language workload extraction |
| Email | Lead notifications and transactional emails |
| Monitoring | Application monitoring and error tracking |
| Development | Maintenance and feature improvements |

The current frontend MVP does not require a backend database or AI API to perform its deterministic cost calculations.

## 4. Cost Control Strategy

To keep operating expenses low:

- Use static pricing data with scheduled manual verification.
- Keep calculations inside the deterministic calculation engine.
- Make AI parsing optional.
- Limit the length of AI parsing requests.
- Apply rate limits to API endpoints.
- Set a documented daily AI API spending cap.
- Use free hosting tiers where appropriate during early validation.

A proposed initial AI API budget is a maximum of $5 per day. This is a spending limit to configure, not an observed operating cost.

## 5. Conversion Funnel

The proposed conversion funnel is:

1. A developer visits TokenWise.
2. The developer enters workload information.
3. TokenWise displays estimated monthly costs.
4. The developer reviews possible savings.
5. Interested users may submit their business contact information.
6. Meterline can follow up with relevant services.

The lead capture and follow-up process is planned and is not yet implemented.

## 6. Illustrative Business Scenario

Consider a hypothetical scenario with:

- 1,000 monthly visitors.
- 30% completing a cost analysis.
- 5% of completed analyses generating leads.
- 10% of those leads becoming customers.

This would produce:

| Metric | Illustrative Result |
|---|---:|
| Monthly visitors | 1,000 |
| Completed analyses | 300 |
| Leads | 15 |
| Customers | 1.5 expected |

These are assumptions, not actual TokenWise performance results.

## 7. Important Business Metrics

Future measurement should include:

- Cost per visitor.
- Cost per completed analysis.
- Lead conversion rate.
- Qualified lead rate.
- Customer acquisition cost.
- Revenue per customer.
- Customer lifetime value.
- Monthly operating expenses.

## 8. Conclusion

TokenWise can provide value as a free entry-point product for Meterline.

Its deterministic calculator keeps the initial operating model relatively simple. Additional costs will arise when backend storage, AI parsing, email delivery, and production monitoring are introduced.

The business model should be validated using actual user behaviour and customer conversations rather than relying on hypothetical conversion assumptions.
