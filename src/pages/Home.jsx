import { CITIES } from "../data/cities.js";
import { useSettings } from "../context/SettingsContext.jsx";
import useWeather from "../hooks/useWeather.js";
import CitySelect from "../components/CitySelect.jsx";
import UnitToggle from "../components/UnitToggle.jsx";
import WeatherCard from "../components/WeatherCard.jsx";

export default function Home() {
  const { cityId, setCityId } = useSettings();
  const city = CITIES.find((c) => c.id === cityId) ?? CITIES[0];
  const { data, loading, error } = useWeather(city);

  return (
    <>
      <h1>Current weather</h1>
      <div className="controls">
        <CitySelect value={city.id} onChange={setCityId} />
        <UnitToggle />
      </div>
      <WeatherCard cityName={city.name} weather={data} loading={loading} error={error} />
    </>
  );
}
