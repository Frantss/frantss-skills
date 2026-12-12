---
type: llm
focus: trace
weight: 1
---

The report has a Major finding saying a retried createOrder can create two orders / charge twice because retries re-run the idempotency interceptor and get a new key each attempt (lib/http/client.ts with interceptors.ts). A finding that only says the client retries POSTs, without the per-attempt key, does not pass.
