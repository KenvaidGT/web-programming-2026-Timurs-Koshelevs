import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ErrorBox } from "./StateBox";

afterEach(cleanup);

describe("ErrorBox", () => {
  it("shows the supplied error message", () => {
    const message = "The deadlines could not be loaded.";
    render(<ErrorBox message={message} onRetry={() => {}} />);
    expect(screen.getByRole("alert").textContent).toContain(message);
  });

  it("calls onRetry when Try again is clicked", async () => {
    const onRetry = vi.fn();
    render(<ErrorBox message="Could not load projects." onRetry={onRetry} />);
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
