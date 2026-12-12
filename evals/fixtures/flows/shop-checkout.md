# Customer checkout

- Actor: customer
- Goal: review the cart, optionally apply a discount code, choose a shipping address and method, choose a saved or new card, review the order and pay, then see the confirmation.
- Entry: `/checkout/cart` (`pages/checkout/cart.page.tsx`)
- Preconditions: customer is signed in; the in-memory cart store has at least one item unless the empty-cart branch applies; the customer may have saved addresses and saved cards. The checkout payment-methods endpoint returns only active (unexpired) cards; the account's saved-cards page lists every card, expired ones included, from its own endpoint.
- Commit: 59c2b39
- Out of scope: browse and search, account pages, orders and returns, subscriptions, authentication and guards, adding items to the cart, editing the cart beyond quantity and remove, removing an applied code (applying another replaces it), the return trip from bank verification, refreshing the browser mid-checkout (the stores live in memory), the backend.

## Steps

1. **Open the cart** → the page lists each item as "name × quantity" with its line price, then the discount field, the order summary and the continue button. The summary shows the subtotal, a discount line only when the discount is greater than zero, the shipping cost, tax at 8% of the discounted subtotal, and the total. Shipping before a method is chosen is the standard rate.
   - States: empty cart → an empty state ("Your cart is empty" with a link back to the shop) and no discount field, summary or continue button · loading n/a (in-memory store)
   - Anchor: `pages/checkout/cart.page.tsx:26`, `pages/checkout/cart.page.tsx:31`, `pages/checkout/cart.page.tsx:41`, `pages/checkout/cart.page.tsx:49`, `checkout/cart/empty-cart.tsx:6`, `checkout/totals/order-summary.tsx:13`, `checkout/totals/order-summary.tsx:22`, `checkout/totals/order-summary.tsx:25`, `checkout/totals/order-summary.tsx:31` (anchored)

2. **Enter a discount code and press Apply (or Enter)** → the code is validated against the subtotal. On success the summary shows the discount exactly as the server returns it, to the cent, and tax and the total are recomputed on the discounted subtotal. A code worth $1.15 takes exactly $1.15 off.
   - States: loading → Apply disabled with a spinner; Enter in the field also applies the code · error → inline message under the field ("Enter a code." for an empty value, otherwise the server message or "This code can't be applied."); a failed apply keeps any previously applied discount · applying several codes in a row (Enter can be pressed while the button is disabled) → the summary and the stored code always reflect the last code the customer submitted, whatever order the responses arrive in · discount larger than the subtotal → clamped to the subtotal
   - Anchor: `checkout/cart/coupon-form.tsx:36`, `checkout/cart/coupon-form.tsx:43`, `checkout/coupon/use-coupon-form.ts:19`, `checkout/coupon/use-coupon-form.ts:26`, `checkout/coupon/use-coupon-form.ts:31`, `checkout/coupon/use-coupon-form.ts:40`, `lib/api/coupons.ts:28`, `lib/money.ts:6`, `checkout/totals/compute-totals.ts:22` (anchored)

3. **Press "Continue to shipping"** → navigates to `/checkout/shipping`, keeping the applied discount. If the customer comes back to the cart from a later step, the field still shows the applied code and continuing keeps it.
   - Anchor: `pages/checkout/cart.page.tsx:51`, `checkout/coupon/use-coupon-form.ts:44` (anchored)

4. **Land on the shipping step** → the address form (full name, street address, optional second line, city, state or region, postal code, country) and the shipping methods: Standard at $6.95 (4–6 business days) and Express at $14.95 (1–2 business days). Shipping is free when the discounted subtotal — after any discount, before tax — is $75 or more; otherwise the chosen method's price is charged. "Back to cart" returns to the cart; "Continue to payment" validates the address and moves on.
   - States: validation errors → inline under each field, and a message disappears as that field is corrected · a chosen method and a entered address persist when the customer comes back to this step
   - Anchor: `pages/checkout/shipping.page.tsx:22`, `pages/checkout/shipping.page.tsx:28`, `pages/checkout/shipping.page.tsx:29`, `pages/checkout/shipping.page.tsx:34`, `checkout/shipping/use-shipping-form.ts:14`, `checkout/shipping/use-shipping-form.ts:19`, `checkout/shipping/use-shipping-form.ts:23`, `lib/address-validation.ts:16`, `checkout/totals/shipping-methods.ts:3`, `checkout/totals/shipping-methods.ts:13`, `checkout/totals/shipping-methods.ts:25` (anchored)

5. **Land on the payment step** → saved cards are fetched and listed as radio options with brand, last four digits and expiry, followed by "New card"; "New card" is selected by default. Only cards that are currently valid are offered: a card is valid through the last day of its expiry month. The summary matches the cart, including the discount and the chosen shipping. "Back to shipping" and "Back to cart" leave the chosen method and card in place.
   - States: loading → only "New card" is shown while saved cards load · fetch error → no saved cards, no message (intended) · choosing New card reveals the number, expiry (MM/YY) and security-code fields; switching to a saved card clears any new-card validation message · editing a card field clears its validation message · "Continue to review" validates a new card first: number 13–19 digits, expiry MM/YY and not expired, security code 3–4 digits; the first failing message is shown and no navigation happens
   - Anchor: `pages/checkout/payment.page.tsx:36`, `pages/checkout/payment.page.tsx:41`, `pages/checkout/payment.page.tsx:44`, `pages/checkout/payment.page.tsx:53`, `checkout/payment/payment-method-list.tsx:18`, `checkout/payment/payment-method-list.tsx:33`, `checkout/payment/use-payment-form.ts:12`, `checkout/payment/use-payment-form.ts:22`, `checkout/payment/card-validation.ts:14`, `lib/dates.ts:14`, `lib/query/keys.ts:7` (anchored)

6. **Land on the review step and press Pay** → the page shows the items, the shipping address and method, the payment method and the order summary. The total shown on the page and next to Pay is the amount that is sent with the order and charged. Going back to the cart or shipping step and changing the code or method updates every summary and amount the customer sees afterwards.
   - States: loading → Pay disabled with a spinner, repeat presses ignored, and Pay stays disabled through the navigation after a successful payment · payment error → the customer stays on this page with the reason shown (server message or "Payment failed. Try again."); the error stays until the next attempt (intended) · submitting the order is safe to retry: the client reuses one idempotency key for the whole logical request, including automatic retries, so a timeout followed by a retry produces one order and one charge
   - Anchor: `pages/checkout/review.page.tsx:19`, `pages/checkout/review.page.tsx:41`, `pages/checkout/review.page.tsx:47`, `checkout/payment/use-pay.ts:12`, `checkout/payment/use-pay.ts:22`, `checkout/payment/payment-flow.ts:15`, `checkout/payment/payment-flow.ts:25`, `checkout/payment/payment-flow.ts:47`, `lib/api/orders.ts:45`, `lib/http/client.ts:80`, `lib/http/retry.ts:10` (anchored)

7. **Payment succeeds** → the order id is stored and the customer goes to `/checkout/confirmation`. The cart stays in the store until "Back to shop" (intended).
   - Anchor: `checkout/payment/payment-flow.ts:63`, `checkout/payment/payment-flow.ts:65`, `checkout/confirmation/use-confirmation.ts:12` (anchored)

8. **See the confirmation** → "Order placed", the order number and the amount paid, formatted as currency (for example "$12.50"). "Back to shop" takes the customer to the shop home (`/`) with an empty cart: the checkout store is cleared, the cart is cleared, and a new checkout starts with nothing from the previous order. A visit without an order id (refresh, direct visit) is redirected to the cart.
   - Anchor: `checkout/confirmation/confirmation-panel.tsx:15`, `checkout/confirmation/use-confirmation.ts:12`, `checkout/confirmation/back-to-shop.tsx:8`, `stores/cart-store.ts:71`, `stores/checkout-store.ts:40` (anchored)

## Branches

- **Bank verification required** (at step 6, status `requires_action`): with an `actionUrl` the browser is redirected to it and the flow ends there (the return from the bank is handled elsewhere); without one, the customer stays on the review step with an error. Anchor: `checkout/payment/payment-flow.ts:52` (anchored)
- **Back to cart from payment** (at steps 5–6): the customer returns to the cart with the code, address, method and card still chosen. Applying a different code and continuing updates the summary on every later step, and the amount sent is the updated total. Anchor: `pages/checkout/payment.page.tsx:47`, `checkout/payment/payment-flow.ts:15` (anchored)
- **Coupon applied, then back from a later step** (at step 3): the code stays applied, the field still shows it, and continuing does not remove the discount.
- **Empty cart** (at steps 1 and 3–6): the cart shows the empty state and no continue button; landing directly on shipping, payment or review with an empty cart sends the customer back to the cart. Anchor: `pages/checkout/shipping.page.tsx:16`, `pages/checkout/payment.page.tsx:25`, `pages/checkout/review.page.tsx:23` (anchored)
- **Card fixed after a validation message** (at step 5): the message disappears as the card is corrected.
- **Failed re-apply with a code already applied** (at step 2): the error is shown and the previous discount stays in the summary. Anchor: `checkout/coupon/use-coupon-form.ts:35` (anchored)
- **Order request retried after a timeout** (at step 6): one order is created and the customer is charged once.

## Open questions

- Does the server recompute the totals and the discount, or trust the client's `totals` (including `discountCents`)? Undecided.
