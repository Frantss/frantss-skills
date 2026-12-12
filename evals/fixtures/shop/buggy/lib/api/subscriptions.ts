import { http } from '~/lib/http/client';
import type { ApiResult } from '~/lib/http/types';
import type { Subscription, SubscriptionPlanId } from '~/lib/types';

export function getSubscription(): Promise<ApiResult<Subscription>> {
  return http.get<Subscription>('/subscription');
}

export function changePlan(planId: SubscriptionPlanId): Promise<ApiResult<Subscription>> {
  return http.post<Subscription>('/subscription/plan', { planId });
}

export function cancelSubscription(): Promise<ApiResult<Subscription>> {
  return http.post<Subscription>('/subscription/cancel', {});
}
