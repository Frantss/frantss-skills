import { useRouter } from 'next/router';
import { Button } from '~/components/ui/button';
import { checkoutStore } from '~/stores/checkout-store';

export function BackToShop() {
  const router = useRouter();

  async function goBackToShop() {
    await router.push('/');
    checkoutStore.reset();
  }

  return <Button onClick={goBackToShop}>Back to shop</Button>;
}
