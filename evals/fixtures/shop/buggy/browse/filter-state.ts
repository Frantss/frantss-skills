import type { ParsedUrlQuery } from 'querystring';
import type { ProductFilters } from '~/lib/types';

export type BrowseSort = 'featured' | 'price-asc' | 'price-desc';

export type BrowseState = {
  query: string;
  category: string;
  sort: BrowseSort;
};

export const defaultBrowseState: BrowseState = {
  query: '',
  category: '',
  sort: 'featured',
};

function readParam(value: string | string[] | undefined) {
  return typeof value === 'string' ? value : '';
}

function readSort(value: string): BrowseSort {
  return value === 'price-asc' || value === 'price-desc' ? value : 'featured';
}

export function parseBrowseState(raw: ParsedUrlQuery): BrowseState {
  return {
    query: readParam(raw.q),
    category: readParam(raw.category),
    sort: readSort(readParam(raw.sort)),
  };
}

export function toProductFilters(state: BrowseState, page = 1): ProductFilters {
  return {
    query: state.query || undefined,
    category: state.category || undefined,
    sort: state.sort,
    page,
  };
}
