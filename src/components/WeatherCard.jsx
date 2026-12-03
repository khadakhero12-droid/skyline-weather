import { describeWeather } from "../data/weatherCodes.js";
import { useSettings } from "../context/SettingsContext.jsx";

const toDisplay = (c, unit) => Math.round(unit === "F" ? (c * 9) / 5 + 32 : c);

export default function WeatherCard({ cityName, weather, loading, error }) {
  const { unit } = useSettings();

  if (error) {
    return (
      <div className="card" role="alert">
        <p className="error">Couldn’t load weather for {cityName}. {error}. Pick the city again to retry.</p>
      </div>
    );
  }

  return (
    <section className="card" aria-busy={loading} aria-live="polite">
      <h2 className="card__city">{cityName}</h2>
      {!weather ? (
        <p>Loading weather…</p>
      ) : (
        <>
          <p className="card__temp">
            {toDisplay(weather.tempC, unit)}°<small>{unit}</small>
          </p>
          <p className="card__cond">{describeWeather(weather.code)}</p>
          <dl className="card__stats">
            <div><dt>Humidity</dt><dd>{weather.humidity}%</dd></div>
            <div><dt>Wind</dt><dd>{Math.round(weather.windKmh)} km/h</dd></div>
          </dl>
          {loading && <p className="muted">Updating…</p>}
        </>
      )}
    </section>
  );
}
