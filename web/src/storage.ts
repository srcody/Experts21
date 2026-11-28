import { useEffect, useState } from "react";

/** useState that persists to localStorage (conversations survive a page reload). */
export function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full or unavailable: keep in memory only */
    }
  }, [key, value]);
  return [value, setValue] as const;
}
