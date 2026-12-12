import Link from 'next/link';
import { useRouter } from 'next/router';

const LINKS = [
  { href: '/account/profile', label: 'Profile' },
  { href: '/account/payment-methods', label: 'Saved cards' },
  { href: '/account/addresses', label: 'Addresses' },
];

export function AccountNav() {
  const router = useRouter();

  return (
    <nav className="account-nav" aria-label="Account">
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={router.pathname === link.href ? 'page' : undefined}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
