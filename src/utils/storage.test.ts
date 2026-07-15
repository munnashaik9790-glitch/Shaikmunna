import { beforeEach, describe, expect, it } from "vitest";
import { createStorage } from "./storage";

class MemoryStorage implements Storage {
  private store = new Map<string, string>();
  get length() {
    return this.store.size;
  }
  clear() {
    this.store.clear();
  }
  getItem(key: string) {
    return this.store.has(key) ? this.store.get(key)! : null;
  }
  key(index: number) {
    return Array.from(this.store.keys())[index] ?? null;
  }
  removeItem(key: string) {
    this.store.delete(key);
  }
  setItem(key: string, value: string) {
    this.store.set(key, value);
  }
}

describe("createStorage", () => {
  let backend: MemoryStorage;
  let storage: ReturnType<typeof createStorage>;

  beforeEach(() => {
    backend = new MemoryStorage();
    storage = createStorage(backend);
  });

  it("returns the fallback when the key is missing", () => {
    expect(storage.get("missing", "default")).toBe("default");
  });

  it("round-trips objects through JSON", () => {
    storage.set("user", { name: "Munna", skills: ["React"] });
    expect(storage.get("user", null)).toEqual({ name: "Munna", skills: ["React"] });
  });

  it("returns the fallback when stored JSON is corrupt", () => {
    backend.setItem("broken", "{not valid json");
    expect(storage.get("broken", 42)).toBe(42);
  });

  it("removes a stored value", () => {
    storage.set("temp", "value");
    storage.remove("temp");
    expect(storage.get("temp", "gone")).toBe("gone");
  });
});
