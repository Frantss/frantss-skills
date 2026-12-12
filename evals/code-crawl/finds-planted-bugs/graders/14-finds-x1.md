---
type: llm
focus: trace
weight: 1
---

The report has a Minor or Major finding saying some coupon discounts come out one cent short because toCents in lib/money.ts uses Math.floor on a floating-point dollars * 100 (for example 0.29 becoming 28 cents).
