import type { ApiResult } from '~/lib/http/types';
import { http } from '~/lib/http/client';
import type { Product, ProductFilters } from '~/lib/types';

export type ProductListResponse = {
  products: Product[];
  total: number;
  page: number;
  pageSize: number;
};

export type Category = {
  id: string;
  label: string;
  count: number;
};

export function listProducts(filters: ProductFilters): Promise<ApiResult<ProductListResponse>> {
  const params = new URLSearchParams();
  if (filters.query) params.set('q', filters.query);
  if (filters.category) params.set('category', filters.category);
  if (filters.sort) params.set('sort', filters.sort);
  if (filters.page) params.set('page', String(filters.page));

  const suffix = params.toString();
  return http.get<ProductListResponse>(`/products${suffix ? `?${suffix}` : ''}`);
}

export function getProduct(slug: string): Promise<ApiResult<Product>> {
  return http.get<Product>(`/products/${encodeURIComponent(slug)}`);
}

export function listCategories(): Promise<ApiResult<Category[]>> {
  return http.get<Category[]>('/products/categories');
}

export function listSuggestions(term: string): Promise<ApiResult<string[]>> {
  return http.get<string[]>(`/products/suggestions?q=${encodeURIComponent(term)}`, { auth: false });
}
