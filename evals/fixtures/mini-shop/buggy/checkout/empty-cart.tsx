import Link from 'next/link';

export function EmptyCart() {
  return (
    <section className="empty-cart">
      <h1>Your cart is empty</h1>
      <p>Add something from the shop to check out.</p>
      <Link href="/">Back to shop</Link>
    </section>
  );
}
