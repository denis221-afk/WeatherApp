export default function DailyForecast({daily}) {
    if (!daily || !daily.time || !daily.temp) {
    return <div>Loading daily forecast...</div>;
  }

  const {time, temp} = daily;

    const days = time.slice(0, 7).map((t, index) => {
    const date = new Date(t);
    const day = date.toLocaleDateString("en-US", {
      weekday: "long",
    });

    return {
      day,
      temp: temp[index],
    };
  });


  return (
    <div className="daily">
      {days.map((d) => (
        <div className="day" key={d.day}>
          <div className="d">{d.day}</div>
          <div className="t">{d.temp}</div>
        </div>
      ))}
    </div>
  );
}
