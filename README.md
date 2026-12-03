# Skyline Weather

A responsive, client-side multi-page weather app built with React, React Router and Vite.

## Features

- **Routing:** `/` (dashboard), `/about`, `/contact` via React Router, with a shared `<Navbar>` using `NavLink` (no full page reloads).
- **Live weather:** the default city loads on mount via `useEffect`; choosing another city from the controlled `<select>` (7 cities) fetches fresh data automatically.
- **Persistent settings:** temperature unit (°C/°F), theme (light/dark) and the last selected city are stored in `localStorage` and restored on reload.
- **Accessible contact form:** Name, Email and Message (`<textarea>`) each paired with a `<label htmlFor>`.

## API choice: Open-Meteo

[Open-Meteo](https://open-meteo.com/) (`https://api.open-meteo.com/v1/forecast`) was chosen because it is a free REST API that **requires no API key and no environment variables**, and it supports browser (CORS) requests. Each city is mapped to fixed coordinates in `src/data/cities.js`. Temperature is fetched in Celsius and converted client-side, so toggling the unit makes no extra request.

> Open-Meteo's free tier is for non-commercial use. Review their terms before deploying commercially.

## Local setup

Requires Node.js 18+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the production build
```

No `.env` file is needed.

## Project structure

```
src/
  components/   Navbar, CitySelect, UnitToggle, WeatherCard
  pages/        Home, About, Contact
  context/      SettingsContext (unit, theme, city + persistence)
  hooks/        useLocalStorage, useWeather
  services/     weatherApi (fetch wrapper)
  data/         cities, weather code descriptions
```

## Avoiding infinite render loops

- `useWeather`'s effect depends only on `city.id` (a primitive), never on an object recreated each render.
- Each fetch uses an `AbortController`; the effect cleanup cancels in-flight requests so stale responses never overwrite newer ones.
- `useLocalStorage` reads storage once (lazy initial state) and only writes when its value changes.
- The context value is memoized with `useMemo`.

## Using a different API (e.g. OpenWeatherMap)

Swap the implementation in `src/services/weatherApi.js`, add `VITE_OPENWEATHER_KEY=your_key` to a `.env` file, read it with `import.meta.env.VITE_OPENWEATHER_KEY`, and keep the returned shape `{ tempC, humidity, code, windKmh }`. You would also need to replace the WMO code mapping in `src/data/weatherCodes.js`.
