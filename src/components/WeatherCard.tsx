import { fetchWeather } from "../api";
import { describeWeather } from "../format";
import { isBoolean } from "../guards";
import { useFetch } from "../hooks/useFetch";
import { useLocalStorage } from "../hooks/useLocalStorage";
import StatCard from "./StatCard";

export const WEATHER_CONSENT_KEY = "campusflow.week10.weatherConsent";

const smallButton = "mt-2 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-violet-600";

interface WeatherCardProps {
  index?: string;
}

function WeatherCard({ index = "04" }: WeatherCardProps) {
  const [consent, setConsent] = useLocalStorage<boolean>(WEATHER_CONSENT_KEY, false, isBoolean);

  if (!consent) {
    return (
      <StatCard index={index} label="Rīga now" value="–" note="Weather comes from Open-Meteo. It will see your IP address.">
        <button type="button" className={smallButton} onClick={() => setConsent(true)}>
          Show weather
        </button>
      </StatCard>
    );
  }

  return <LiveWeather index={index} onTurnOff={() => setConsent(false)} />;
}

interface LiveWeatherProps {
  index: string;
  onTurnOff: () => void;
}

function LiveWeather({ index, onTurnOff }: LiveWeatherProps) {
  const { state: weather } = useFetch(fetchWeather);
  const turnOff = (
    <button type="button" className={smallButton} onClick={onTurnOff}>
      Turn off
    </button>
  );

  if (weather.status === "loading") {
    return <StatCard index={index} label="Rīga now" value="…" note="Loading weather…" />;
  }
  if (weather.status === "error") {
    return (
      <StatCard index={index} label="Rīga now" value="–" note="Weather unavailable" tone="danger">
        {turnOff}
      </StatCard>
    );
  }
  const { temperature, windSpeed, weatherCode, time } = weather.data;
  return (
    <StatCard
      index={index}
      label="Rīga now"
      value={`${Math.round(temperature)} °C`}
      note={`${describeWeather(weatherCode)} · wind ${Math.round(windSpeed)} km/h · ${time.slice(11)}`}
    >
      {turnOff}
    </StatCard>
  );
}

export default WeatherCard;
