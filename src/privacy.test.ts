import { beforeEach, describe, expect, it } from "vitest";
import { campusFlowKeys, deleteMyData, exportMyData, listStoredData } from "./privacy";
import { installTestStorage } from "./testStorage";

let storage = installTestStorage();

beforeEach(() => {
  storage = installTestStorage();
  storage.setItem("campusflow.week10.localProjects", "[]");
  storage.setItem("campusflow.week05.localProjects", "[]");
  storage.setItem("other-app.token", "abc");
});

describe("privacy helpers", () => {
  it("finds only CampusFlow keys, including earlier weeks", () => {
    expect(campusFlowKeys(storage)).toEqual([
      "campusflow.week05.localProjects",
      "campusflow.week10.localProjects",
    ]);
  });

  it("lists UTF-8 byte sizes for stored CampusFlow data", () => {
    storage.setItem("campusflow.note", "🧭");
    expect(listStoredData(storage)).toContainEqual({ key: "campusflow.note", bytes: 4 });
  });

  it("deletes CampusFlow data and leaves other apps alone", () => {
    expect(deleteMyData(storage)).toBe(2);
    expect(campusFlowKeys(storage)).toEqual([]);
    expect(storage.getItem("other-app.token")).toBe("abc");
  });

  it("includes the supplied export timestamp", () => {
    const json = exportMyData(storage, new Date("2026-11-30T09:00:00Z"));
    expect(json).toContain('"exportedAt": "2026-11-30T09:00:00.000Z"');
  });

  it("does not put another app's data into the export", () => {
    const json = exportMyData(storage, new Date("2026-11-30T09:00:00Z"));
    expect(json).not.toContain("other-app");
    expect(json).not.toContain("abc");
  });

  it("exports malformed JSON as text without throwing", () => {
    storage.setItem("campusflow.corrupt", "{oops");
    expect(() => exportMyData(storage, new Date("2026-11-30T09:00:00Z"))).not.toThrow();
    expect(exportMyData(storage, new Date("2026-11-30T09:00:00Z"))).toContain('"campusflow.corrupt": "{oops"');
  });
});
