import { useState, useEffect } from "react";
import { fetchCurrentWeather } from "../services/weatherApi.js";

/**
 * Fetches weather whenever `city` changes (including first mount).
 * The effect depends on city.id only, so there is no render loop, and
 * AbortController discards stale responses if the user switches quickly.
 */
export default function useWeather(city) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    const controller = new AbortController();
    setState((prev) => ({ ...prev, loading: true, error: null }));

    fetchCurrentWeather(city, controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err) => {
        if (err.name === "AbortError") return;
        setState({ data: null, loading: false, error: err.message });
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city.id]);

  return state;
}
