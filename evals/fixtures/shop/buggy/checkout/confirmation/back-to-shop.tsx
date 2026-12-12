import { useRouter } from 'next/router';
import { Button } from '~/components/ui/button';
import { checkoutStore } from '~/stores/checkout-store';

export function BackToShop() {
  const router = useRouter();

  function goBackToShop() {
    checkoutStore.reset();
    void router.push('/');
  }

  return <Button onClick={goBackToShop}>Back to shop</Button>;
}
