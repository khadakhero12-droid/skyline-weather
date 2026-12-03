import { useSettings } from "../context/SettingsContext.jsx";

export default function UnitToggle() {
  const { unit, toggleUnit } = useSettings();
  return (
    <div className="field">
      <span id="unit-label">Temperature unit</span>
      <button
        className="btn"
        onClick={toggleUnit}
        aria-labelledby="unit-label"
        aria-pressed={unit === "F"}
      >
        {unit === "C" ? "Celsius (°C) – switch to °F" : "Fahrenheit (°F) – switch to °C"}
      </button>
    </div>
  );
}
