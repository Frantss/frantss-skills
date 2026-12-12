---
type: llm
focus: trace
weight: 1
---

The report has a Major or Minor finding saying applying codes in quick succession (Enter while a request is in flight) can leave an older code's discount stored, because apply in use-coupon-form.ts has no latest-request guard.
