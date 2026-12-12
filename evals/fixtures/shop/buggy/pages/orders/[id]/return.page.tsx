import { useRouter } from 'next/router';
import { PageHeader } from '~/components/common/page-header';
import { Alert } from '~/components/ui/alert';
import { Skeleton } from '~/components/ui/skeleton';
import { ReturnForm } from '~/orders/return-form';
import { useOrder } from '~/orders/use-order';
import { useStartReturn } from '~/orders/use-start-return';

export default function ReturnPage() {
  const router = useRouter();
  const id = typeof router.query.id === 'string' ? router.query.id : '';
  const { order, loading } = useOrder(id);
  const { startReturn, submitting, errors } = useStartReturn();

  if (loading) return <Skeleton lines={5} />;

  if (!order) return <Alert tone="error">We could not find that order.</Alert>;

  return (
    <main>
      <PageHeader title="Start a return" description="Tell us what went wrong and we will take it from there." />
      {errors.length > 0 ? <Alert tone="error">{errors[0]?.message}</Alert> : null}
      <ReturnForm
        order={order}
        submitting={submitting}
        onSubmit={(input) => {
          void startReturn(input).then((result) => {
            if (result.ok) router.push(`/orders/${order.id}`);
          });
        }}
      />
    </main>
  );
}
