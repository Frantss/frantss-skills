---
type: llm
focus: trace
weight: 1
---

The report has a Minor or Major finding saying some coupon discounts are one cent short because lib/money.ts converts dollars with Math.floor(dollars * 100) (floating point, for example 1.15 → 114).
