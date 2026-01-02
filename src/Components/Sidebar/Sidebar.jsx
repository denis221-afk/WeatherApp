import HourlyForecast from "./HourlyForecast";

export default function Sidebar({hourly}) {
  return (
    <aside className="sidebar">
      <HourlyForecast hourly={hourly} />

      <div
        style={{
          background: "rgba(255,255,255,0.02)",
          padding: 14,
          borderRadius: 12,
        }}
      >
        Additional controls
      </div>
    </aside>
  );
}
