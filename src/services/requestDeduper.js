import { getCurrentUser } from "./authService";

const pendingRequests = new Map();
const CACHE_TTL_MS = 10_000;
const STALE_DATA_TTL_MS = 2 * 60_000;

export function dedupeRequest(key, request) {
  const existing = pendingRequests.get(key);
  if (existing?.promise) return existing.promise;
  if (existing?.expiresAt > Date.now()) return Promise.resolve(existing.value);
  const staleEntry = existing?.staleUntil > Date.now() ? existing : null;

  const promise = Promise.resolve().then(request);
  pendingRequests.set(key, { promise });

  promise.then(
    (value) => {
      if (pendingRequests.get(key)?.promise === promise) {
        const cachedAt = Date.now();
        pendingRequests.set(key, {
          value,
          expiresAt: cachedAt + CACHE_TTL_MS,
          staleUntil: cachedAt + STALE_DATA_TTL_MS,
        });
      }
    },
    () => {
      if (pendingRequests.get(key)?.promise === promise) {
        if (staleEntry) pendingRequests.set(key, staleEntry);
        else pendingRequests.delete(key);
      }
    },
  );

  return promise;
}

export function requestKey(endpoint, params) {
  const user = getCurrentUser();
  const userScope = user ? `${user.id ?? "unknown"}:${user.role ?? user.role_record?.name ?? "unknown"}` : "anonymous";
  const normalized = Object.entries(params).sort(([left], [right]) => left.localeCompare(right));
  return `${endpoint}:${userScope}:${JSON.stringify(normalized)}`;
}

export function getCachedRequest(key, { allowStale = false } = {}) {
  const entry = pendingRequests.get(key);
  const now = Date.now();
  if (entry?.expiresAt > now || (allowStale && entry?.staleUntil > now)) return entry.value;
  if (entry && !entry.promise) pendingRequests.delete(key);
  return undefined;
}

export function invalidateRequests(endpoint) {
  for (const key of pendingRequests.keys()) {
    if (key.startsWith(`${endpoint}:`)) pendingRequests.delete(key);
  }
}
