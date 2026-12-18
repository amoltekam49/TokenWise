
# TokenWise – Product Metrics

## 1. Overview

TokenWise aims to help developers and businesses understand their LLM spending and identify potential cost-saving opportunities.

Product metrics will help evaluate whether users find the calculator useful and whether it generates meaningful opportunities for Meterline.

The current MVP does not yet have analytics tracking. The following metrics are proposed for a future implementation.

## 2. Acquisition Metrics

These metrics measure how users discover TokenWise.

- Website visitors.
- New visitors.
- Returning visitors.
- Traffic sources.
- Landing page conversion rate.

## 3. Activation Metrics

Activation measures whether users experience the core product value.

Important events include:

- Workload form started.
- Workload analysis completed.
- Model recommendations displayed.
- Potential savings displayed.

**Primary activation metric:** Percentage of visitors who successfully complete at least one workload analysis.

## 4. Engagement Metrics

These metrics help measure ongoing product usage.

- Analyses per user.
- Number of workloads saved.
- Repeat visits.
- Number of model comparisons.
- Average time spent completing an analysis.

## 5. Conversion Metrics

TokenWise is intended to support Meterline's lead generation.

Future conversion metrics include:

- Lead form submissions.
- Lead conversion rate.
- Qualified leads.
- Leads contacted by Meterline.
- Leads converted into customers.

## 6. Product Quality Metrics

The application should also measure technical reliability.

- Cost calculation test pass rate.
- Application error rate.
- Page loading performance.
- Workload analysis completion rate.
- Invalid input rate.

## 7. Measurement Plan

A future analytics implementation could track events such as:

| Event | Purpose |
|---|---|
| `page_view` | Measure website traffic |
| `workload_started` | Measure user interest |
| `analysis_completed` | Measure activation |
| `recommendation_viewed` | Measure recommendation engagement |
| `lead_submitted` | Measure lead conversion |

Analytics should avoid collecting sensitive prompts or unnecessary personal information.

## 8. Success Criteria

Initial success criteria should be established after collecting baseline data.

The first priority is to understand whether visitors can complete workload analysis successfully and find the results useful.

Actual performance should be evaluated using real analytics rather than assumed conversion rates.
