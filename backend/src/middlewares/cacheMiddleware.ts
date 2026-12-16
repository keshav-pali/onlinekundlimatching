import type { Request, Response, NextFunction } from "express";

interface CacheEntry {
  expiresAt: number;
  payload: unknown;
}

const memoryCache = new Map<string, CacheEntry>();

export function createMemoryCache(ttlMs = 5 * 60 * 1000) {
  return (req: Request, res: Response, next: NextFunction) => {
    const key = `${req.originalUrl}:${JSON.stringify(req.body || {})}`;
    const hit = memoryCache.get(key);
    if (hit && hit.expiresAt > Date.now()) {
      return res.json(hit.payload);
    }

    const originalJson = res.json.bind(res);
    res.json = ((body: unknown) => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        memoryCache.set(key, { expiresAt: Date.now() + ttlMs, payload: body });
      }
      return originalJson(body);
    }) as Response["json"];

    return next();
  };
}
