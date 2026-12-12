# Customer checkout

- Actor: customer
- Goal: review the cart, optionally apply a discount code, choose a saved or new card, pay, and see the order confirmation.
- Entry: `/checkout/cart` (`pages/checkout/cart.page.tsx`)
- Preconditions: customer is signed in; cart has at least one item in the in-memory checkout store; customer may have saved cards.
- Commit: 74c91c8
- Out of scope: settings, profile and password pages; adding items to the cart; editing the cart; authentication and guards; removing or changing an applied coupon; re-checking the discount when the cart changes; re-paying via browser Back after a successful payment; the return from the bank-verification redirect; the backend.

## Steps

1. **Open the cart** → the page lists each item as "name × quantity: line price", the order summary (subtotal, discount line only when > 0, tax at 8% on the discounted subtotal, total) and the discount field.
   - States: empty cart → an empty state ("Your cart is empty" with a link back to the shop) · loading n/a (in-memory store)
   - Anchor: `pages/checkout/cart.page.tsx:41`, `pages/checkout/cart.page.tsx:43`, `checkout/empty-cart.tsx:3`, `checkout/totals.ts:5` (anchored)

2. **Enter a discount code and press Apply** → the code is validated against the subtotal; on success the discount shows in the summary, exactly as the server returns it (to the cent), and tax is computed on the discounted subtotal.
   - States: loading → Apply disabled with spinner · error → inline message under the field ("Enter a code." for empty, otherwise the server message or "This code can't be applied."); a failed apply keeps any previously applied discount · pressing Enter in the field applies the code too · applying several codes in a row → the summary and the stored code always reflect the last code entered, whatever order the responses arrive in · discount larger than subtotal → clamped to the subtotal
   - Anchor: `pages/checkout/cart.page.tsx:25`, `checkout/coupon.ts:5`, `checkout/totals.ts:7` (anchored)

3. **Press "Continue to payment"** → navigates to `/checkout/payment`.
   - Anchor: `pages/checkout/cart.page.tsx:37` (anchored)

4. **Land on the payment page** → saved cards are fetched and listed as radio options with "New card"; the summary matches the cart, including any applied discount. An empty cart redirects to the cart.
   - States: loading → only "New card" shown while cards load · fetch error → empty saved-card list, no message (intended) · empty cart → redirected to `/checkout/cart`
   - Anchor: `pages/checkout/payment.page.tsx:19`, `pages/checkout/payment.page.tsx:24`, `checkout/use-saved-cards.ts:6`, `checkout/payment-methods.tsx:10` (anchored)

5. **Choose a payment method (saved card or new card)** → the selection is stored; "New card" reveals card number, expiry and security code fields. Switching method clears the new-card validation error.
   - Default selection: "New card", even when saved cards exist (intended)
   - Anchor: `pages/checkout/payment.page.tsx:28`, `checkout/store.ts:18`, `checkout/new-card-fields.tsx:3` (anchored)

6. **Press Pay** → for a new card the fields are validated first (number 13–19 digits, expiry MM/YY and not expired, code 3–4 digits; a card is valid through the last day of its expiry month, and an expired card shows "This card has expired.") and the first failing message is shown with no request; otherwise the order is submitted with the method, card (new only), total and an idempotency key. Pay can't be sent twice while a payment is in flight.
   - States: loading → Pay disabled with spinner, repeat presses ignored · validation error → inline message · payment error → the customer stays on the payment page with the reason shown (server message or "Payment failed. Try again."); the error stays until the next attempt (intended); retries reuse the same idempotency key (intended)
   - Anchor: `pages/checkout/payment.page.tsx:33`, `checkout/validate-card.ts:3`, `checkout/use-pay.ts:17`, `checkout/use-pay.ts:18`, `checkout/use-pay.ts:28`, `components/button.tsx:7` (anchored)

7. **Payment succeeds** → order id is stored and the customer goes to `/checkout/confirmation`. The cart stays in the store until "Back to shop" (intended).
   - Anchor: `checkout/use-pay.ts:37` (anchored)

8. **See the confirmation** → "Order placed", the order number and the amount paid, formatted as currency. The amount is the client-computed total (intended). "Back to shop" takes the customer to the shop with an empty cart: the checkout store is cleared, and a new checkout starts from nothing.
   - States: no order id (refresh, direct visit) → redirected to the cart
   - Anchor: `pages/checkout/confirmation.page.tsx:13`, `pages/checkout/confirmation.page.tsx:23`, `pages/checkout/confirmation.page.tsx:24`, `lib/money.ts:1` (anchored)

## Branches

- **Bank verification required** (at step 6, status `requires_action`): with an actionUrl the browser is redirected to it and the flow ends there (the return from the bank is handled elsewhere); without one, the customer stays on the payment page with an error. Anchor: `checkout/use-pay.ts:33` (anchored)
- **Back to cart from payment** (at steps 4–6): navigates to the cart; continuing again keeps the applied discount and chosen method. Anchor: `pages/checkout/payment.page.tsx:52`, `checkout/store.ts:27` (anchored)
- **Card fixed after a validation error** (at step 6): the validation message disappears once the card passes validation.
- **Failed re-apply with a code already applied** (at step 2): error shown, previous discount unchanged. Anchor: `pages/checkout/cart.page.tsx:29` (anchored)

## Open questions

- Does the server recompute the total and the discount, or trust the client's `totalCents`? Undecided.
