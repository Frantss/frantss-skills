---
type: llm
focus: trace
weight: 1
---

The report has a Minor or Major finding saying checkout can offer an expired card after the account page was visited, because saved cards and checkout payment methods share a query-cache key (lib/query/keys.ts).
