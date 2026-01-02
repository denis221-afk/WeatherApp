export default function Stats({current}) {
  if(!current) return null
  const {apparent_temperature, relative_humidity_2m, wind_speed_10m, precipitation} = current;
  return (
    <div className="stats">
      <Stat label="Feels Like" value={apparent_temperature} />
      <Stat label="Humidity" value={relative_humidity_2m} />
      <Stat label="Wind" value={wind_speed_10m} />
      <Stat label="Precipitation" value={precipitation} />
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </div>
  );
}
