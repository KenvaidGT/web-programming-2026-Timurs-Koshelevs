import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router";
import PrivacyPage from "./PrivacyPage";
import { deleteMyData } from "../privacy";
import { installTestStorage } from "../testStorage";

beforeEach(() => {
  installTestStorage();
  window.localStorage.setItem("campusflow.week10.localProjects", "[]");
});

afterEach(cleanup);

describe("PrivacyPage", () => {
  it("requires confirmation before deleting data and then refreshes the list", () => {
    const onDeleteAll = vi.fn(() => deleteMyData(window.localStorage));
    render(<MemoryRouter><PrivacyPage onDeleteAll={onDeleteAll} /></MemoryRouter>);

    fireEvent.click(screen.getByRole("button", { name: "Delete my data" }));
    expect(screen.getByText("This deletes all CampusFlow data in this browser.")).toBeTruthy();
    expect(onDeleteAll).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Yes, delete everything" }));
    expect(onDeleteAll).toHaveBeenCalledTimes(1);
    expect(window.localStorage.getItem("campusflow.week10.localProjects")).toBeNull();
    expect(screen.getByText("Nothing is stored.")).toBeTruthy();
  });

  it("can cancel the two-step deletion", () => {
    const onDeleteAll = vi.fn();
    render(<MemoryRouter><PrivacyPage onDeleteAll={onDeleteAll} /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "Delete my data" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onDeleteAll).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Delete my data" })).toBeTruthy();
  });
});
