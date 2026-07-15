export interface JsonStorage {
  get<T>(key: string, fallback: T): T;
  set<T>(key: string, value: T): void;
  remove(key: string): void;
}

export function createStorage(backend: Storage): JsonStorage {
  return {
    get<T>(key: string, fallback: T): T {
      const raw = backend.getItem(key);
      if (raw === null) return fallback;
      try {
        return JSON.parse(raw) as T;
      } catch {
        return fallback;
      }
    },
    set<T>(key: string, value: T): void {
      backend.setItem(key, JSON.stringify(value));
    },
    remove(key: string): void {
      backend.removeItem(key);
    },
  };
}
