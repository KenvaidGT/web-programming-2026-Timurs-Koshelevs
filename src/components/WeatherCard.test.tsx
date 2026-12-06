import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import WeatherCard, { WEATHER_CONSENT_KEY } from "./WeatherCard";
import { installTestStorage } from "../testStorage";

beforeEach(() => {
  installTestStorage();
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("WeatherCard", () => {
  it("does not call Open-Meteo without consent", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<WeatherCard index="04" />);
    expect(screen.getByRole("button", { name: "Show weather" })).toBeTruthy();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("requests weather and remembers consent after the user opts in", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}"));
    render(<WeatherCard index="04" />);
    fireEvent.click(screen.getByRole("button", { name: "Show weather" }));
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(window.localStorage.getItem(WEATHER_CONSENT_KEY)).toBe("true");
  });
});
