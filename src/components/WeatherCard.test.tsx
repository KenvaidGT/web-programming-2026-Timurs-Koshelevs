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

  it("requests weather after opt-in and lets the user turn it off", async () => {
    const body = JSON.stringify({ current: { time: "2026-12-06T12:00", temperature_2m: 4, wind_speed_10m: 8, weather_code: 0 } });
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(body));
    render(<WeatherCard index="04" />);
    fireEvent.click(screen.getByRole("button", { name: "Show weather" }));
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(window.localStorage.getItem(WEATHER_CONSENT_KEY)).toBe("true");
    fireEvent.click(await screen.findByRole("button", { name: "Turn off" }));
    expect(window.localStorage.getItem(WEATHER_CONSENT_KEY)).toBe("false");
    expect(screen.getByRole("button", { name: "Show weather" })).toBeTruthy();
  });

  it("rejects a corrupted consent value", () => {
    window.localStorage.setItem(WEATHER_CONSENT_KEY, '"yes"');
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<WeatherCard index="04" />);
    expect(screen.getByRole("button", { name: "Show weather" })).toBeTruthy();
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
