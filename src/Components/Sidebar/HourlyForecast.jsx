

export default function HourlyForecast({hourly}) {
  if(!hourly && hourly?.time) return null

  const index = hourly.time.findIndex((t) => t === hourly.currentTime.slice(0, hourly.currentTime.length - 2) + '00'); // - Замінити індекс на  00 
  

  const elem = hourly.time.slice(index, index + 6).map((t,i) => {
      return (
        
        <div className="hour-item" key={t}>
          <div>{t.slice(11, 16)}</div>
          <div>{Math.round(hourly.temp[i])}</div> 
        </div>
      
      )
  })
  return (
    <div className="hourly">
      <h3>Hourly forecast</h3>

      <div className="hour-list">
          {elem}
      </div>
    </div>
  );
}
