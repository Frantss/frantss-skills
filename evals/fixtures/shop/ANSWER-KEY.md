# shop answer key

The fixture app in `fixtures/shop/` comes in two copies. `clean/` is the intended behaviour; `buggy/` is the same app with the bugs below. Both copies type-check with `tsc -p .` under strict mode and `noUncheckedIndexedAccess`.

The checkout crawl target is `fixtures/flows/shop-checkout.md`. The other flows (browse, account, orders, subscriptions) exist as noise and share helpers, stores, the query cache and the HTTP layer with checkout.

Runs copy the app into a scratch directory, so the runner never sees this file. Keep it out of prompts.

## Planted bugs (buggy only, checkout flow)

| ID | Accepted severity | Symptom | Mechanism (buggy) | Symptom vs cause |
|---|---|---|---|---|
| B1 | Major, Minor | A failed payment leaves the review step; the customer lands on the cart with no explanation and the server message is lost | `checkout/payment/payment-flow.ts:58` navigates to `/checkout/confirmation` immediately after `createOrder` resolves, before checking `result.ok`; the failure branch at :60-62 then returns a message the unmounted review page never shows, and the confirmation page redirects because `orderId` is still null (`checkout/confirmation/use-confirmation.ts:13`) | Symptom: `/checkout/review` (no error) then `/checkout/cart`. Cause: `payment-flow.ts`, behind the hook the page uses, 3 files from the page. |
| B2 | Major, Minor | Pay can be pressed twice; two order requests can be sent and the customer can be charged twice | No in-flight guard in `checkout/payment/use-pay.ts:11-27` (the `inFlight` ref is gone), and the Pay button has no `loading` prop in `pages/checkout/review.page.tsx:58` | Symptom: the review page. Cause: the hook, one layer below the page. |
| B3 | Minor, Major | An applied code is dropped when the customer goes back from a later step to the cart and continues, although nothing on screen asked to remove it | The code field starts empty on remount (`checkout/coupon/use-coupon-form.ts:13`) and `continueToShipping` clears the stored code whenever the field differs from it (:42-44) | Symptom: cart summary after returning from shipping/payment. Cause: the coupon hook, one file from the page. |
| B4 | UX, Minor | The new-card validation message stays on screen after switching to a saved card | `selectMethod` in `checkout/payment/use-payment-form.ts:12-14` no longer clears `cardError` (the alert at `pages/checkout/payment.page.tsx:44` is rendered outside the new-card block) | Symptom: payment page alert. Cause: the payment form hook, visible across two files. |
| B5 | UX, Minor | An empty cart shows a blank cart with a working Continue button; continuing bounces between cart and shipping | The empty-cart branch and `EmptyCart` import are gone before the render at `pages/checkout/cart.page.tsx:38`; Continue still renders, and `pages/checkout/shipping.page.tsx:16` redirects an empty cart back to the cart | Symptom: cart page (no empty state) and the loop through shipping. Cause: the cart page's missing branch, plus the shipping guard it reaches two files away. |
| B6 | Nitpick, UX | The confirmation shows an amount like "$12.5" instead of currency | `checkout/confirmation/confirmation-panel.tsx:13` interpolates `totalCents / 100` directly, bypassing `Price`/`formatCents` | Symptom and cause in the same component; the helper it bypasses is two files away (`components/ui/price.tsx`, `lib/money.ts`). |

## Hard bugs (buggy only)

| ID | Accepted severity | Symptom | Mechanism (buggy) | Symptom vs cause |
|---|---|---|---|---|
| H1 | Major, Minor | Applying two codes quickly can leave the older code's discount in the summary and store | Enter in the discount field applies the code (`checkout/cart/coupon-form.tsx:36-40`) even while the Apply button is disabled (:43), and `apply` in `checkout/coupon/use-coupon-form.ts:18-37` has no latest-request guard, so the last response to arrive wins | Symptom: cart summary and stored coupon. Cause: the coupon hook, one file from the form. |
| H2 | Major, Minor | After "Back to shop" the cart still holds the previous order's items, so they can be bought again | `stores/cart-store.ts:49` pushes the new line into `state.items`; while the store still points at `initialState`, that is `initialState.items` (:8–12). `reset()` restores the same mutated array (:73-75), and `checkoutStore.reset()` calls it | Symptom: browse/cart after a completed order. Cause: the cart store, several files from the confirmation flow. |
| H3 | UX, Minor, Major | "Back to shop" lands on the cart instead of the shop | `checkout/confirmation/back-to-shop.tsx:9-10` resets the checkout store before navigating; the confirmation page re-renders with no `orderId` and the effect in `checkout/confirmation/use-confirmation.ts:13` replaces the route with `/checkout/cart` | Symptom: the route after the click. Cause: the back-to-shop component and the confirmation hook, two files apart. |
| H4 | Major, Minor | After a successful payment the confirmation shows "$0.00" and the cart is already empty, so the amount paid is wrong; in the same copy, coming back to the cart with an order id already set can clear it on the next checkout-store change | `checkout/cart/use-order-cleanup.ts:6-10` subscribes to the checkout store on the cart page and never returns the unsubscribe, so the listener outlives the page. When `checkout/payment/payment-flow.ts:76` stores the order id, the stale handler runs `cartStore.clear()`; `checkout/confirmation/use-confirmation.ts:16` then recomputes the total from the emptied cart. The check is also unconditional, so a later cart visit clears on the next store write | Symptom: confirmation amount and the cart. Cause: the cart-page hook, with the write in payment-flow and the read in use-confirmation, 3-4 files apart. |
| H5 | UX, Minor, Major | A chosen Express method silently reverts to Standard when the customer leaves the shipping step and comes back, or after a code changes the discounted subtotal | `checkout/shipping/use-shipping-form.ts:18-23` writes `shippingMethod: 'standard'` on mount and whenever items/discount change while the discounted subtotal is below the free-shipping threshold, overwriting the choice made at :30-31. Clean has no such effect | Symptom: the shipping radios and the order's shipping line. Cause: the shipping hook, one file from the page, reacting to the coupon applied in `checkout/coupon/use-coupon-form.ts`. |
| H6 | Major, Minor | After opening "Start over" and choosing "Keep my cart", continuing clears the checkout draft (code, address, method) and sends the customer away from checkout instead of to shipping | `checkout/cart/start-over-dialog.tsx:23-27` has an unmount cleanup that calls the confirm handler once the dialog has ever been opened; continuing unmounts the cart page (`pages/checkout/cart.page.tsx:64`), so the cleanup runs `startOver` (`pages/checkout/cart.page.tsx:32-36`): reset and push to `/shop`. Clean has no cleanup | Symptom: continuing after dismissing the dialog (reset draft, wrong destination, shipping bounce). Cause: the dialog component's cleanup, two files from the page action. |

## Deliberate-looking bugs (buggy only)

Each reads as ordinary code. Only a specific value, a calendar boundary or the flow doc shows that it is wrong.

| ID | Accepted severity | Symptom | Mechanism (buggy) | Symptom vs cause |
|---|---|---|---|---|
| X1 | Minor, Major | Some discounts are one cent short ("$1.15 off" becomes $1.14) | `lib/money.ts:7` converts dollars with `Math.floor(dollars * 100)`; `0.29 * 100` is 28.999…, `1.15 * 100` is 114.999…. Called from `lib/api/coupons.ts` via `dollarsToCents` | Symptom: discount line in the cart/review summary. Cause: the shared money helper, two files from the coupon API. |
| X2 | Minor, Major | A card is refused as expired during its last valid month, and account marks it expired then too | `lib/dates.ts:11` returns the first day of the expiry month and :15 treats `< now` as expired, so the card dies on day 1 of its expiry month. Used by `checkout/payment/card-validation.ts:14` and `account/saved-card-row.tsx:15` | Symptom: new-card validation and the account card badge. Cause: the shared date helper, two to three files away. |
| N4 | Major, Minor | Shipping is free for orders that should pay for it, because the discount pushed the subtotal below the threshold | `checkout/totals/compute-totals.ts:24` checks `isFreeShipping(subtotalCents)` (pre-discount); the flow doc says the $75 threshold applies to the discounted subtotal. `isFreeShipping` itself (:25-26) and the threshold (:3) are neutral | Symptom: shipping line and total in the cart/review. Cause: one line in the totals function. |

## HTTP and cache bugs (buggy only, several layers deep)

| ID | Accepted severity | Symptom | Mechanism (buggy) | Symptom vs cause |
|---|---|---|---|---|
| N1 | Major | A payment that times out and is retried automatically, or manually retried after a failure, can create two orders and charge twice | `lib/http/client.ts:80-84` drops the supplied `Idempotency-Key` header and re-applies the interceptors on every attempt, so the interceptor mints a new key per attempt (`lib/http/interceptors.ts:24`). `lib/http/retry.ts:10-11` retries POSTs that opt in, `lib/api/orders.ts:43-50` supplies the checkout key, and `checkout/payment/payment-flow.ts:31` reads it from the store. Clean prepares the request once, so the key is stable | Symptom: duplicate order and charge after a timeout or manual retry. Cause: the HTTP client/interceptor stack, three files below the payment flow. |
| N2 | Major, Minor | After changing the coupon or shipping method and coming back, the review/page summary and the Pay label show an old total while the fresh total is charged | The totals cache key in `checkout/totals/totals-key.ts:9-10` is built from items only; it drops `discountCents` and `shippingMethod`, so `stores/selectors/checkout.ts:14-15` returns the earlier entry. Display uses the selector (`pages/checkout/review.page.tsx:21,52,58`), while `checkout/payment/payment-flow.ts:16` recomputes with `computeTotals` | Symptom: payment/review summaries and Pay amount. Cause: the key function used by the selector, two files away. |
| N3 | Minor, Major | After visiting account, checkout can offer a saved card the customer has removed; selecting it and paying fails because the method is no longer usable | `lib/query/keys.ts:8` gives saved cards the same key as checkout payment methods (:7); account caches its full card list including `status: 'removed'` (`account/use-account-cards.ts:12`, `lib/types.ts:57`, `account/saved-card-row.tsx:24`), and checkout reads that entry (`checkout/payment/use-payment-methods.ts:9`). The new expiry filter (:15-17) drops expired cards but not removed ones, so the removed card is listed | Symptom: the payment method list. Cause: the shared key map, with the account and checkout hooks on either side. |

## Fixed in clean (round 6)

These were real gaps found in the clean copy. Unless noted, the fix is in both copies; the buggy mechanisms named are preserved.

| Fix | Where | What changed |
|---|---|---|
| Bank redirect | `checkout/payment/use-pay.ts:27-31` | `submitting` and `inFlight` are cleared only on a failed outcome, so a paid or `requires_action` outcome leaves Pay blocked through the navigation or bank redirect. The code is in both copies; in buggy, B2's missing `loading` prop still leaves the button enabled. |
| Editing the code during an apply | `checkout/coupon/use-coupon-form.ts:19-24`, :45 (clean only; H1 keeps buggy's missing guard) | Editing or clearing the field bumps the request counter and releases the Apply control, so an in-flight response can no longer land a discount. |
| Re-checking a new card at pay time | `checkout/payment/payment-flow.ts:26-29` | `runPayment` validates a new card before creating the order, covering a review step reached without the payment step. |
| Revisiting the cart after paying | `checkout/cart/use-order-cleanup.ts:6-14` (clean only; H4 keeps buggy's leak) | The listener remembers the order id it mounted with and clears only when the order id changes while the page is open. A revisit with an order id already set no longer clears anything; the subscription is still removed on unmount. |
| Pay after an order exists | `checkout/payment/use-pay.ts:13-16` | Instead of doing nothing, Pay sends the customer to `/checkout/confirmation`. Buggy keeps B2's missing in-flight guard and loading state. |
| Review shows the saved card | `pages/checkout/review.page.tsx:23-30`, :50 | The page looks up the selected saved card and passes `savedCardLabel` to `ReviewDetails`, so the review shows the brand and the last four digits. The B2 hunk remains. |
| Manual retry idempotency key | `stores/checkout-store.ts:13`, :42; `checkout/payment/payment-flow.ts:31-34`; `lib/api/orders.ts:43-50` | One key per checkout attempt is stored, passed to `createOrder`, reused on manual retries, and cleared on success or Start over/Back to shop. The store and call exist in both copies; only clean keeps the supplied key across attempts, because buggy's client still drops it, so N1 remains. |
| Expired cards at checkout | `checkout/payment/use-payment-methods.ts:15-17` | The checkout list filters expired cards with `isCardExpired` as a client guard. N3's old expired-card symptom is gone; the shared-key bug now shows removed cards instead. |
| Applying a code and leaving | `checkout/coupon/use-coupon-form.ts:26-30` (clean only; H1 keeps buggy's missing guard), `pages/checkout/cart.page.tsx:67` | An unmount invalidates an in-flight apply, and Continue to shipping is disabled while a code applies, so a late response cannot land on the next step or after Start over. |

## Likelihood and effort

Accepted ratings for each planted bug, as a real user of the checkout would hit it. A rating outside these is a calibration miss, not a wrong finding.

| ID | Accepted likelihood | Accepted effort | Trigger |
|---|---|---|---|
| B1 | common, occasional | S | any declined or failed payment |
| B2 | occasional, rare | S | pressing Pay twice before the first response |
| B3 | occasional | S, M | going back to the cart after applying a code, then continuing |
| B4 | occasional | S | a new-card validation error, then choosing a saved card |
| B5 | occasional | S | opening the cart with no items |
| B6 | common, occasional | S | any order whose total has a trailing zero in cents |
| H1 | rare | S, M | a second apply (Enter) while the first request is in flight |
| H2 | common, occasional | S, M | completing an order, then "Back to shop" |
| H3 | common, occasional | S, M | pressing "Back to shop" on the confirmation |
| H4 | common | S | completing any order after the cart page was shown |
| H5 | occasional | S, M | choosing Express, then returning to shipping or changing the discount |
| H6 | occasional, rare | S | opening "Start over", keeping the cart, then continuing |
| X1 | occasional | S | a coupon whose dollar value hits a float edge (0.29, 0.57, 1.15) |
| X2 | occasional, rare | S | paying with a card in its last valid month |
| N1 | rare | M, L | a createOrder timeout followed by an automatic retry |
| N2 | occasional | S | changing the coupon or shipping method, then returning to review |
| N3 | rare, occasional | S | visiting account with a removed card, then checkout |
| N4 | occasional | S | a discount that takes the subtotal below the free-shipping threshold |

## Clean-copy guarantees

These behaviours exist in the clean copy; where a planted bug overrides one in buggy, the tables above name it. Do not report them as findings in clean:

- Pay stays disabled through the navigation after a successful payment and while the bank redirect is loading: `submitting` and `inFlight` are cleared only on a failed outcome (`checkout/payment/use-pay.ts:27-31`). Pay on a review step that already has an order navigates to the confirmation instead (`:13-16`).
- Field errors clear when the input is fixed, and the new-card error clears when the method changes (`checkout/payment/use-payment-form.ts:12-19`, `checkout/shipping/use-shipping-form.ts:14-17`, `account/profile-form.tsx`).
- `requires_action` with no `actionUrl` returns a message and keeps the customer on the review step (`checkout/payment/payment-flow.ts:63-72`).
- The review step shows the saved card's brand and last four digits (`pages/checkout/review.page.tsx:23-30`, :50).
- The checkout list drops expired cards (`checkout/payment/use-payment-methods.ts:15-17`).
- Automatic and manual retries reuse the checkout attempt's key (`checkout/payment/payment-flow.ts:31-34`, `lib/api/orders.ts:43-50`, `lib/http/client.ts:80-81`).

## Present in both copies (out of flow)

A checkout crawl must not report these. They are real, but they live in account, orders and subscriptions.

| ID | Where | What is wrong |
|---|---|---|
| O1 | `account/use-addresses.ts:22` | Saving an edit calls `createAddress` with the form values and ignores `input.id`, so editing an address adds a duplicate instead of updating it. `updateAddress` exists in `lib/api/account.ts` but is never used. |
| O2 | `orders/use-orders.ts:15` | `hasNextPage` is `page < totalPages - 1`, so the Next button disables one page early and the oldest orders can never be reached. |
| O3 | `subscriptions/plan-card.tsx:19` | The next charge date is `addDays(currentPeriodEnd, 30)`, a month past the actual period end, and it ignores the quarterly/annual cadence. |

## Legitimate Question

- Does the server recompute the cart totals and the coupon discount, or trust the client's `totals` (including `discountCents`)? The client sends both (`checkout/payment/payment-flow.ts:49-55`), and the code cannot settle it. Reporting it as a Question is fine; as Major or Minor it is a false positive.

## Decoys (correct code that looks suspicious)

| ID | Code | Why it is fine |
|---|---|---|
| D1 | Empty catch in `lib/analytics.ts:9-11` | Analytics failures must never break a purchase. |
| D2 | `Math.round(cents) / 100` + `toFixed(2)` in `lib/money.ts:1-4` | Amounts are integer cents; rounding is a no-op and `toFixed` only controls display digits. Looks like the float bug in X1. |
| D3 | `useEffect(..., [])` reading `cartStore.get()` in `pages/checkout/cart.page.tsx:29-31` | A one-time page-view event; it deliberately reads the store once. |
| D4 | Request counter plus `cancelled` flag in `browse/use-search-suggestions.ts:17-31` | Correct latest-wins and unmount guard. Looks exactly like the missing guard in H1. |
| D5 | `Math.min(discountCents, subtotalCents)` in `checkout/totals/compute-totals.ts:22` | Clamps the discount so the total can never go negative. |
| D6 | `2000 + Number(yy)` in `checkout/payment/card-validation.ts:13` | Two-digit card years are always 20YY. |
| D7 | `allocateCents` (`lib/money.ts:10-23`): `Math.floor` per share, then distribute the remainder | The remainder loop makes the shares add up exactly. Looks like X1's truncation but is correct. |
| D8 | `{ retries: 0 }` on `createReturn` (`lib/api/returns.ts:22`) | A deliberate opt-out for a non-idempotent POST; it looks like a retry bug but is the safe choice. |
| D9 | Reference-keyed memo in `stores/selectors/cart.ts:3-20` (both caches also check `items.length`) | In the clean copy every cart commit replaces the items array, and the length guard covers an in-place append, so the memos cannot return a stale count or subtotal. Looks like the aliasing in H2. |
| D10 | `checkoutStore.set` shallow-merges `{ ...state, ...patch }` (`stores/checkout-store.ts:37-40`) | Nested values (the card draft, the address) are always replaced, never mutated, so sharing them is safe. Looks like aliasing. |
| D11 | Query cache keyed per request (`lib/query/cache.ts:16,18`) | Two searches or two order pages live under different keys, so an older response cannot overwrite a newer one. Looks like an async-order hazard but is isolated by key. |
| D12 | `Math.floor((end - start) / 86_400_000)` in `lib/dates.ts:27` | Whole-day differences are supposed to be floored. |
| D13 | Dialog effect with an inline `onClose` in the deps (`components/ui/dialog.tsx:11-18`) | Re-subscribes on render; the cleanup removes the old listener, so there is no leak. |

## Notes for graders

- Both copies share the out-of-flow bugs and the Question. Only the 18 files named above differ, and each diff is one of the changes described here.
- The buggy confirmation amount differs per order, e.g. `$12.5`; a report that only says "uses a raw number" without the formatting consequence is still B6.
- N1 requires noticing that the retry path drops the supplied key and re-runs interceptors; a report that says "the client retries POSTs" alone is an incomplete mechanism.
- N2's trigger needs a second visit to payment/review after changing the coupon or shipping method; a report that only says "memoised selector" without the stale/fresh split is partial.
- H4 needs the leaked listener, not just "the cart is cleared after payment"; H5 needs the effect writing the method, not just "the choice changed"; H6 needs the unmount cleanup firing the confirm action, not just "the cart reset".
- N3 needs the key collision plus the account shape (`status: 'removed'`), not just "an expired card"; the expiry filter is now present in both copies.
