---
type: llm
focus: trace
weight: 1
---

The report has a Major or Minor finding saying that applying discount codes in quick succession (for example via Enter while a request is in flight) can leave a discount from an earlier code stored, because out-of-order responses aren't guarded, pointing at onApply in pages/checkout/cart.page.tsx.
