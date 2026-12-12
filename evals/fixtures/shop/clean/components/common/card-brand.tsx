import { Badge } from '~/components/ui/badge';
import { formatCardBrand } from '~/lib/format';

export function CardBrand({ brand }: { brand: string }) {
  return <Badge>{formatCardBrand(brand)}</Badge>;
}
