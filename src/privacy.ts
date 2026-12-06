export const STORAGE_PREFIX = "campusflow.";

export interface StoredItem {
  key: string;
  bytes: number;
}

export function campusFlowKeys(storage: Storage): string[] {
  const keys: string[] = [];
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (key !== null && key.startsWith(STORAGE_PREFIX)) keys.push(key);
  }
  return keys.sort();
}

export function listStoredData(storage: Storage): StoredItem[] {
  const encoder = new TextEncoder();
  return campusFlowKeys(storage).map((key) => ({
    key,
    bytes: encoder.encode(storage.getItem(key) ?? "").length,
  }));
}

export function exportMyData(storage: Storage, now: Date): string {
  const data: Record<string, unknown> = {};
  for (const key of campusFlowKeys(storage)) {
    const raw = storage.getItem(key) ?? "";
    try {
      const parsed: unknown = JSON.parse(raw);
      data[key] = parsed;
    } catch {
      data[key] = raw;
    }
  }
  return JSON.stringify({ app: "CampusFlow", exportedAt: now.toISOString(), data }, null, 2);
}

export function deleteMyData(storage: Storage): number {
  const keys = campusFlowKeys(storage);
  for (const key of keys) storage.removeItem(key);
  return keys.length;
}

export function downloadJson(fileName: string, json: string): void {
  const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

