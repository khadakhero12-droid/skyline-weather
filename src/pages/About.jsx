const STACK = [
  ["React 18", "Component model and hooks (useState, useEffect, useContext)."],
  ["React Router 6", "Client-side routing with no full page reloads."],
  ["Vite", "Dev server and production bundler."],
  ["Open-Meteo API", "Free REST weather data that needs no API key."],
  ["localStorage", "Keeps your unit, theme and last city between visits."],
];

export default function About() {
  return (
    <>
      <h1>About this app</h1>
      <p>Skyline is a small client-side weather app. Everything runs in your browser; there is no backend.</p>
      <h2>Build stack</h2>
      <ul className="stack">
        {STACK.map(([name, desc]) => (
          <li key={name}><strong>{name}</strong>: {desc}</li>
        ))}
      </ul>
    </>
  );
}
