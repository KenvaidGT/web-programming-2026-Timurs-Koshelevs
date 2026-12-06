import { isDeadline, isProject } from "./guards";
import type { CurrentWeather, Deadline, Project } from "./types";

async function getJson(url: string, signal: AbortSignal): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(url, { signal: AbortSignal.any([signal, AbortSignal.timeout(8000)]) });
  } catch (error: unknown) {
    if (error instanceof DOMException && error.name === "TimeoutError") {
      throw new Error("The request timed out after 8 seconds.");
    }
    throw error;
  }
  if (!response.ok) throw new Error(`Request failed with status ${response.status}.`);
  try {
    const data: unknown = await response.json();
    return data;
  } catch (error: unknown) {
    if (error instanceof SyntaxError) throw new Error("The server returned invalid JSON.");
    throw error;
  }
}

export async function fetchProjects(signal: AbortSignal): Promise<Project[]> {
  const data = await getJson("/api/projects.json", signal);
  if (!Array.isArray(data) || !data.every(isProject)) {
    throw new Error("Projects came back in an unexpected format.");
  }
  return data;
}

export async function fetchDeadlines(signal: AbortSignal): Promise<Deadline[]> {
  const data = await getJson("/api/deadlines.json", signal);
  if (!Array.isArray(data) || !data.every(isDeadline)) {
    throw new Error("Deadlines came back in an unexpected format.");
  }
  return data;
}

export async function fetchWeather(signal: AbortSignal): Promise<CurrentWeather> {
  const data = await getJson("https://api.open-meteo.com/v1/forecast?latitude=56.95&longitude=24.11&current=temperature_2m,wind_speed_10m,weather_code&timezone=Europe%2FRiga", signal);
  if (typeof data !== "object" || data === null || !("current" in data)) {
    throw new Error("Weather data came back in an unexpected format.");
  }
  const current = data.current;
  if (typeof current !== "object" || current === null ||
      !("time" in current) || typeof current.time !== "string" ||
      !("temperature_2m" in current) || typeof current.temperature_2m !== "number" ||
      !("wind_speed_10m" in current) || typeof current.wind_speed_10m !== "number" ||
      !("weather_code" in current) || typeof current.weather_code !== "number") {
    throw new Error("Weather data came back in an unexpected format.");
  }
  return { time: current.time, temperature: current.temperature_2m, windSpeed: current.wind_speed_10m, weatherCode: current.weather_code };
}
