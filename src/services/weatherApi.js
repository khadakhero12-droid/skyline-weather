const BASE_URL = "https://api.open-meteo.com/v1/forecast";

/**
 * Fetch current conditions for a coordinate pair.
 * Temperature is always requested in Celsius; the UI converts for display,
 * so toggling units never triggers a network request.
 */
export async function fetchCurrentWeather({ lat, lon }, signal) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
    temperature_unit: "celsius",
  });

  const res = await fetch(`${BASE_URL}?${params}`, { signal });
  if (!res.ok) throw new Error(`Weather service responded with ${res.status}`);

  const data = await res.json();
  const c = data.current;
  return {
    tempC: c.temperature_2m,
    humidity: c.relative_humidity_2m,
    code: c.weather_code,
    windKmh: c.wind_speed_10m,
    updatedAt: c.time,
  };
}
