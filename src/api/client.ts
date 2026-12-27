import * as SecureStore from 'expo-secure-store';

const API_BASE = process.env.EXPO_PUBLIC_CELLIO_API_URL || 'http://localhost:4000/api/v1';
const TOKEN_KEY = 'cellio_consumer_jwt';

export async function setToken(token: string) {
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}
export async function clearToken() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}
async function request<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const token = await SecureStore.getItemAsync(TOKEN_KEY);
  const res = await fetch(`${API_BASE}${path}`, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(opts.headers || {}),
    },
  });
  const json = await res.json();
  if (!res.ok || !json.ok) throw new Error(json.error || `HTTP ${res.status}`);
  return json.data as T;
}

export const ConsumerApi = {
  login: (email: string, password: string) =>
    request<{ token: string; user: any }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  listNearby: (locality?: string) =>
    request<any[]>(`/b2c/listings${locality ? `?locality=${encodeURIComponent(locality)}` : ''}`),
  reserve: (listingId: string, qty: number, idempotencyKey: string) =>
    request<any>('/b2c/reservations', { method: 'POST', headers: { 'Idempotency-Key': idempotencyKey }, body: JSON.stringify({ listingId, qty }) }),
  createSellRequest: (payload: { brand: string; modelName: string; variantLabel: string; localityId: string; declaredCondition: string; estimatedBasePaise: number }) =>
    request<any>('/c2b/requests', { method: 'POST', body: JSON.stringify(payload) }),
  createRepairLead: (payload: { deviceModel: string; issueSummary: string; isWaterDamage?: boolean }) =>
    request<any>('/repair/leads', { method: 'POST', body: JSON.stringify(payload) }),
};
