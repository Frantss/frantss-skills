---
type: llm
focus: trace
weight: 1
---

The report has a Minor or Major finding saying checkout can offer a removed saved card after the account page was visited, because the account's saved cards and checkout's payment methods share a query-cache key (lib/query/keys.ts). A finding that only blames a missing client filter, without the shared key, does not pass.
