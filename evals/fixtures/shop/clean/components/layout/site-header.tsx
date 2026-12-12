import Link from 'next/link';
import { selectItemCount } from '~/stores/selectors/cart';
import { useCart } from '~/stores/cart-store';
import { useSession } from '~/stores/session-store';

export function SiteHeader() {
  const { items } = useCart();
  const { user } = useSession();
  const count = selectItemCount(items);

  return (
    <header className="site-header">
      <Link href="/" className="site-header__brand">
        Northwind Supply
      </Link>
      <nav className="site-header__nav" aria-label="Main">
        <Link href="/shop">Shop</Link>
        <Link href="/orders">Orders</Link>
        <Link href="/subscriptions">Subscriptions</Link>
        <Link href="/account/profile">{user ? user.name : 'Account'}</Link>
        <Link href="/checkout/cart">Cart ({count})</Link>
      </nav>
    </header>
  );
}
