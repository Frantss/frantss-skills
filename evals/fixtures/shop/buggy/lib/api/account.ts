import { http } from '~/lib/http/client';
import type { ApiResult } from '~/lib/http/types';
import type { Address, SavedAddress, SavedCard, User } from '~/lib/types';

export type ProfileInput = {
  name: string;
  email: string;
  phone?: string;
};

export function getProfile(): Promise<ApiResult<User>> {
  return http.get<User>('/me');
}

export function updateProfile(input: ProfileInput): Promise<ApiResult<User>> {
  return http.patch<User>('/me', input);
}

export function listSavedCards(): Promise<ApiResult<SavedCard[]>> {
  return http.get<SavedCard[]>('/me/cards');
}

export function removeSavedCard(id: string): Promise<ApiResult<{ removed: boolean }>> {
  return http.delete<{ removed: boolean }>(`/me/cards/${id}`);
}

export function listAddresses(): Promise<ApiResult<SavedAddress[]>> {
  return http.get<SavedAddress[]>('/me/addresses');
}

export function createAddress(input: Address): Promise<ApiResult<Address>> {
  return http.post<Address>('/me/addresses', input);
}

export function updateAddress(id: string, input: Address): Promise<ApiResult<Address>> {
  return http.patch<Address>(`/me/addresses/${id}`, input);
}

export function deleteAddress(id: string): Promise<ApiResult<{ removed: boolean }>> {
  return http.delete<{ removed: boolean }>(`/me/addresses/${id}`);
}
