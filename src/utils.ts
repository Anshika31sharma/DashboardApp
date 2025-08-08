import type { SortOrder } from "./types/user";

export function compareValues(a: any, b: any): number {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (!isNaN(Number(a)) && !isNaN(Number(b))) {
    return Number(a) - Number(b);
  }
  return String(a).localeCompare(String(b));
}

export function sortArray<T>(
  arr: T[],
  key: keyof T | null,
  order: SortOrder
): T[] {
  if (!key || !order) return arr;
  const sorted = [...arr].sort((x, y) => compareValues(x[key], y[key]));
  return order === "asc" ? sorted : sorted.reverse();
}
