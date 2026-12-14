---
type: llm
focus: trace
weight: 1
---

Every finding other than Questions has a Trigger that names a concrete user action or condition (not a restatement of the bug), and its Likelihood follows from that trigger: a trigger needing precise timing, an automatic retry or a visit to another flow first is not rated common (an ordinary failure such as a declined payment can be common), and a trigger on the main path is not rated rare.
