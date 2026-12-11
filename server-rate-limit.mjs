/**
 * Optional server-side rate-limit reference for an authenticated API.
 *
 * This is intentionally dependency-free and in-memory for illustration.
 * Replace the Map with a distributed store (for example Redis/KV/Durable Objects)
 * before production. Client-side limits in app.js are convenience controls only.
 */

export function createRateLimiter({ limit, windowMs, key = request => request.ip || 'anonymous' }) {
  const buckets = new Map();

  return function rateLimit(request, response, next) {
    const now = Date.now();
    const bucketKey = key(request);
    const current = buckets.get(bucketKey);
    const bucket = !current || now - current.startedAt >= windowMs
      ? { count: 0, startedAt: now }
      : current;

    bucket.count += 1;
    buckets.set(bucketKey, bucket);

    const remaining = Math.max(0, limit - bucket.count);
    const retryAfter = Math.max(1, Math.ceil((bucket.startedAt + windowMs - now) / 1000));
    response.setHeader('RateLimit-Limit', String(limit));
    response.setHeader('RateLimit-Remaining', String(remaining));
    response.setHeader('RateLimit-Reset', String(Math.ceil((bucket.startedAt + windowMs) / 1000)));

    if (bucket.count > limit) {
      response.setHeader('Retry-After', String(retryAfter));
      return response.status(429).json({
        error: 'rate_limit_exceeded',
        message: 'Too many requests. Retry after the indicated period.'
      });
    }

    return next();
  };
}

// Example (Express-style):
// app.post('/api/ai-assist', createRateLimiter({ limit: 10, windowMs: 60_000, key: req => req.user.id }), handler);
// app.post('/api/document-extraction', createRateLimiter({ limit: 5, windowMs: 60_000, key: req => req.user.id }), handler);
