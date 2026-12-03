import { createContext, useContext, useEffect, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { DEFAULT_CITY_ID } from "../data/cities.js";

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [unit, setUnit] = useLocalStorage("weather:unit", "C");
  const [theme, setTheme] = useLocalStorage("weather:theme", "light");
  const [cityId, setCityId] = useLocalStorage("weather:city", DEFAULT_CITY_ID);

  // Reflect theme on <html> so CSS variables switch globally.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = useMemo(
    () => ({
      unit,
      theme,
      cityId,
      setCityId,
      toggleUnit: () => setUnit((u) => (u === "C" ? "F" : "C")),
      toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
    }),
    [unit, theme, cityId, setCityId, setUnit, setTheme]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
};
