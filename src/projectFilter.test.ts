import { describe, expect, it } from "vitest";
import { filterProjects } from "./projectFilter";
import type { Project } from "./types";

function project(id: string, status: Project["status"]): Project {
  return { id, title: `Project ${id}`, description: "Test project", category: "Frontend", status, dueDate: "2026-12-01", progress: 50 };
}

const projects = [project("a", "active"), project("b", "done"), project("c", "active")];

describe("filterProjects", () => {
  it("returns every project for 'all'", () => {
    expect(filterProjects(projects, "all").map((item) => item.id)).toEqual(["a", "b", "c"]);
  });

  it("returns only active projects for 'active'", () => {
    expect(filterProjects(projects, "active").map((item) => item.id)).toEqual(["a", "c"]);
  });

  it("returns only done projects for 'done'", () => {
    expect(filterProjects(projects, "done").map((item) => item.id)).toEqual(["b"]);
  });

  it("returns an empty list when no projects match", () => {
    expect(filterProjects([], "done")).toEqual([]);
  });
});
