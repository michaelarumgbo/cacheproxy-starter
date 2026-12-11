import * as cacheStore from "../cache/cacheStore.js";

const TTL = 60_000;

function generateCacheKey(req) {
  return `${req.method}:${req.param}`;
}

export function getCachedResponse(method, param) {
  const key = generateCacheKey({ method, param });

  const cached = cacheStore.get(key);

  if (!cached) return null;

  if (Date.now() > cached.expiresAt) {
    cacheStore.remove(key);
    return null;
  }

  return cached;
}

export function cacheResponse(method, param, response) {
  const key = generateCacheKey({ method, param });

  cacheStore.set(key, {
    ...response,
    exxpiresAt: Date.now() + TTL,
  });
}
