import { Select } from '~/components/ui/select';
import type { BrowseSort } from './filter-state';

const CATEGORY_OPTIONS = [
  { value: '', label: 'All categories' },
  { value: 'camp', label: 'Camp' },
  { value: 'kitchen', label: 'Kitchen' },
  { value: 'apparel', label: 'Apparel' },
  { value: 'tools', label: 'Tools' },
];

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
];

type ProductFiltersProps = {
  category: string;
  sort: BrowseSort;
  onCategoryChange: (category: string) => void;
  onSortChange: (sort: BrowseSort) => void;
};

export function ProductFilters({
  category,
  sort,
  onCategoryChange,
  onSortChange,
}: ProductFiltersProps) {
  return (
    <div className="product-filters">
      <label className="product-filters__field">
        Category
        <Select
          value={category}
          options={CATEGORY_OPTIONS}
          onChange={(event) => onCategoryChange(event.target.value)}
        />
      </label>
      <label className="product-filters__field">
        Sort
        <Select
          value={sort}
          options={SORT_OPTIONS}
          onChange={(event) => onSortChange(event.target.value as BrowseSort)}
        />
      </label>
    </div>
  );
}
