---
tags: [user-flows]
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

Map the checkout flow in this app (cart to confirmation). I already know what it should do:
- A failed payment keeps you on the payment page and shows the reason.
- Going back to the cart keeps an applied discount code.
- An empty cart shows an empty state with a link back to the shop.
- Pay can only be pressed once per attempt.
- If the bank needs verification, you're sent to the bank's page.
Don't ask me about those again.
