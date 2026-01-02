import Stats from "./Stats";
import DailyForecast from "./DailyForecast";

export default function MainCard({current, daily}) {
  if (!current && !daily) return null;



  const WEATHER_CODES = {
  0: "☀️",
  1: "🌤",
  2: "⛅️",
  3: "☁️",
  45: "🌫",
  48: "🌫🧊",
  51: "🌦",
  53: "🌦",
  55: "🌧",
  56: "🌧🧊",
  57: "🌧🧊",
  61: "🌦",
  63: "🌧",
  65: "🌧🌧",
  66: "🌧🧊",
  67: "🌧🧊❄",
  71: "🌨",
  73: "🌨❄",
  75: "❄❄",
  77: "🌨",
  80: "🌦",
  81: "🌧",
  82: "🌧🌧💦",
  85: "🌨",
  86: "❄🌨",
  95: "⛈⚡",
  96: "⛈🌨",
  97: "⛈❄❄"
}



  function getToday() {
    const date = new Date(); 
    const day = date.toLocaleDateString('EN', {weekday: 'long'});
    const mounth = date.toLocaleDateString('EN', {month: "long"})
    const year = date.getFullYear();
    const d = date.getDate();

    return `${day}, ${mounth}, ${year}, ${d}`
    
  
  }

  return (
    <section className="main-card" id="mainCard">
      <div className="main-top">
        <div>
          <div className="location">{current.locality}, {current?.countryName}</div>
          <div className="date">{getToday()}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div className="weather-icon">
              {WEATHER_CODES[current.weather_code]}
          </div>
          <div className="big-temp">{Math.round(current.currentTemp)}</div>
        </div>
      </div>

      <Stats current={{...current}}/>
      <DailyForecast daily={{...daily}}/>
    </section>
  );
}
