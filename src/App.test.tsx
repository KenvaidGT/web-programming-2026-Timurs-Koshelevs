import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router";
import App from "./App";
import { installTestStorage } from "./testStorage";

beforeEach(() => {
  installTestStorage();
  window.scrollTo = vi.fn();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("CampusFlow data deletion", () => {
  it("clears app state before removing all CampusFlow storage keys", () => {
    window.localStorage.setItem("campusflow.week10.localProjects", "[]");
    window.localStorage.setItem("campusflow.week10.weatherConsent", "true");
    window.localStorage.setItem("other-app.token", "keep");
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("[]"));

    render(<MemoryRouter initialEntries={["/privacy"]}><App /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "Delete my data" }));
    fireEvent.click(screen.getByRole("button", { name: "Yes, delete everything" }));

    expect(window.localStorage.getItem("campusflow.week10.localProjects")).toBeNull();
    expect(window.localStorage.getItem("campusflow.week10.weatherConsent")).toBeNull();
    expect(window.localStorage.getItem("other-app.token")).toBe("keep");
    expect(screen.getByText("Nothing is stored.")).toBeTruthy();
  });
});
