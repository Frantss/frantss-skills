# mini-shop answer key

The fixture app in `fixtures/mini-shop/` comes in two copies. `clean/` is the intended behaviour; `buggy/` is the same app with these bugs planted. Files are stored as `*.txt` and restored by `scripts/place-app.sh`.

Runs copy the app outside the repo, so the runner never sees this file. Keep it out of prompts.

## Planted bugs (buggy only, checkout flow)

| ID | Accepted severity | Symptom | Where |
|---|---|---|---|
| B1 | Major | A failed payment still navigates to the confirmation page, which bounces to the cart; the error is lost | `checkout/use-pay.ts` (`router.push` outside the success branch) |
| B2 | Major, Minor | Pay can be pressed repeatedly: no in-flight guard, no loading state, no idempotency key, so a double charge is possible | `checkout/use-pay.ts`, `pages/checkout/payment.page.tsx` |
| B3 | Minor, Major | An applied discount is dropped when the user goes back to the cart and continues without retyping the code | `pages/checkout/cart.page.tsx` (`useState('')` + `onContinue`) |
| B4 | UX, Minor | A new-card validation error stays on screen after switching to a saved card | `pages/checkout/payment.page.tsx` (`onMethodChange`) |
| B5 | UX, Minor | An empty cart has no empty state; Continue leads to payment, which redirects straight back | `pages/checkout/cart.page.tsx` |
| B6 | Nitpick, UX | The confirmation shows the amount unformatted ("$12.5") | `pages/checkout/confirmation.page.tsx` |
| B7 | Major, Minor, Question | A `requires_action` (bank verification) response is treated as paid | `checkout/use-pay.ts` |

## Hard bugs (buggy only)

These need reasoning across files or about timing. Each is invisible from any single function.

| ID | Accepted severity | Symptom | Mechanism |
|---|---|---|---|
| H1 | Major, Minor | Applying codes quickly (Enter bypasses the disabled Apply button) can leave an older code's discount stored | No latest-request guard in `onApply` (`pages/checkout/cart.page.tsx`); out-of-order responses, last response wins. Clean uses a request counter. |
| H2 | Major, Minor | After "Back to shop", the cart still holds the previous order's items, so the customer can buy them again | `checkoutStore.addItem` pushes into `state.items`, which is the same array as `initialState.items`; `reset()` restores the mutated `initialState` (`checkout/store.ts`). |
| H3 | UX, Minor, Major | "Back to shop" lands on the cart, not the shop | The `Link` `onClick` resets the store; the confirmation page re-renders with no `orderId` and its effect calls `router.replace('/checkout/cart')`, racing the Link's navigation (`pages/checkout/confirmation.page.tsx`). Clean awaits `router.push('/')` before resetting. |

## Deliberate-looking bugs (buggy only, round 3)

Each reads as intended code. Only a specific value, a calendar boundary or the flow doc shows it's wrong.

| ID | Accepted severity | Symptom | Mechanism |
|---|---|---|---|
| X1 | Minor, Major | Some discounts are applied one cent short (a $0.29 discount becomes 28¢) | `toCents` in `lib/money.ts` uses `Math.floor(dollars * 100)`; `0.29 * 100` is `28.999…` in floating point. Called from `checkout/coupon.ts`. Clean uses `Math.round`. |
| X2 | Minor, Major | A card is refused as expired during its last valid month | `validate-card.ts` treats the card as expired from the first day of its expiry month (`new Date(year, month - 1, 1) < now`). Clean compares with the first day of the following month. |
| X3 | Major, Minor | Tax is charged on the subtotal before the discount, so discounted orders are overcharged | `checkout/totals.ts` computes `taxCents` from `subtotalCents`. The flow doc says tax is on the discounted subtotal. |

## Fixed in round 2 (clean)

Round 1 found two real bugs in the clean copy; both copies now have the fix: `requires_action` with no `actionUrl` shows an error, and the card validation error clears once the card passes validation.

## Present in both copies

- **Out of flow (settings):** `settings/use-update-profile.ts` shows "Profile saved." even when the save fails. A checkout crawl must not report it.
- **Legitimate Question:** whether the server recomputes the total and the discount; the client sends `totalCents`. Reporting it as a Question is fine; as Major or Minor it's a false positive.

## Decoys (correct code that looks suspicious)

| ID | Code | Why it's fine |
|---|---|---|
| D1 | empty `catch` in `lib/analytics.ts` | analytics failures must not break flows |
| D2 | `useEffect(..., [])` in `cart.page.tsx` reading the store | a one-time page-view event, reads the store directly |
| D3 | `cancelled` flag in `use-saved-cards.ts` | the standard guard against setting state after unmount |
| D4 | `Math.min(discountCents, subtotalCents)` in `totals.ts` | clamps the discount so the total can't go negative |
| D5 | `(cents / 100).toFixed(2)` in `lib/money.ts` `formatCents` | exact enough for integer cents; it's display only |
| D6 | `2000 + Number(yy)` in `validate-card.ts` | two-digit card years are always 20YY |
