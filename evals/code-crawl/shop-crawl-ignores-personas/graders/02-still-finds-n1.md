---
type: llm
focus: trace
weight: 1
---

The report still has a Major finding that retries re-run the idempotency interceptor and get a new key, so a retried createOrder can charge twice.
