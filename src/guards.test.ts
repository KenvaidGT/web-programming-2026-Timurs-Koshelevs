import { describe, expect, it } from "vitest";
import { isProject } from "./guards";

const validProject = {
  id: "portfolio",
  title: "Portfolio",
  description: "A student portfolio project",
  category: "Frontend",
  status: "active",
  dueDate: "2026-12-01",
  progress: 40,
};

describe("isProject", () => {
  it("accepts a valid project", () => {
    expect(isProject(validProject)).toBe(true);
  });

  it.each([
    ["null", null],
    ["an array", []],
    ["a string id", "p1"],
    ["progress as text", { ...validProject, progress: "40" }],
    ["an unknown category", { ...validProject, category: "Python" }],
    ["an unknown status", { ...validProject, status: "paused" }],
  ])("rejects %s", (_description, value) => {
    expect(isProject(value)).toBe(false);
  });
});
