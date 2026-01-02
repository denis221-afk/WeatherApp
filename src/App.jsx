
// Hooks
import { useEffect, useState, lazy, Suspense } from "react";
import { useLoadding } from "./Hooks/LoadingContext";

// componetns
const Header = lazy(() => import("./Components/Header/Header"));
const SearchBar = lazy(() => import("./Components/SearchBar.jsx/SearchBar"));
const MainCard = lazy(() => import("./Components/MainCard/MainCard"));
const Sidebar = lazy(() => import("./Components/Sidebar/Sidebar"));
const Loader = lazy(() => import("./Components/Loader"));

// modules
import { getCoords } from "./modules/getPostion.module";
import axios from "axios";


export default function App() {
  const [current, setCurrent] = useState('');
  const [daily, setDaily] = useState('');
  const [hourly, setHoulry] = useState({ time: [], temperature_2m: [] }); 
  const {loadding, setLoadding} = useLoadding();
  const [params, setParams] = useState([
    'temperature_2m', 
    'weather_code', 
    'apparent_temperature', 
    'relative_humidity_2m', 
    'wind_speed_10m', 
    'precipitation', 
  ])
  

  useEffect(() => {
      getMateoData();
  },[])

// First Render  
  async function getMateoData() {
    const crods = await getCoords();
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${crods.lat}&longitude=${crods.long}&current=${params.join(',')}&hourly=${params[0]}&daily=temperature_2m_max&timezone=auto`;

    axios.get(url)
      .then(response => {

        setCurrent({
          currentTemp: response.data.current.temperature_2m, 
          currentTime: response.data.current.time, 
          weather_code: response.data.current.weather_code, 
          apparent_temperature: response.data.current.apparent_temperature,
          relative_humidity_2m: response.data.current.relative_humidity_2m, 
          wind_speed_10m: response.data.current.wind_speed_10m, 
          precipitation: response.data.current.precipitation,

        })
        setDaily({
          time: response.data.daily.time, 
          temp: response.data.daily.temperature_2m_max

        })

        setHoulry({
          time: response.data.hourly.time, 
          temp: response.data.hourly.temperature_2m,
          currentTime: response.data.current.time
        })

      })
      .then(() => {
        axios(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${crods.lat}&longitude=${crods.long}&localityLanguage=eng`)
        .then(res => {
          setCurrent(prev => ({
            ...prev, 
            countryName: res.data.countryName, 
            locality: res.data.locality, 


          }))
        })

      }) 
      .then(response => {
      
      })
      .finally(setLoadding(!loadding))
      
  }

  // searchCity 


  async function onSearchCity(value) {
    setLoadding(true);
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${value}&count=1&language=en`; 
    let cords = {
      lat: 0,
      long: 0
    }

    const response = await axios.get(url)
        cords.lat = response.data.results[0].latitude; 
        cords.long = response.data.results[0].longitude; 
        const current = await onSelect(cords.lat, cords.long);


       await setCurrent({
          ...current,         
          countryName: response.data.results[0].country, 
          locality: response.data.results[0].name, 
        }); 

      setLoadding(false);

  }

  async function onSelect(lat, long) {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=${params.join(',')}&hourly=${params[0]}&daily=temperature_2m_max&timezone=auto`;
        
      const response = await axios.get(url)
            setDaily({
              time: response.data.daily.time, 
              temp: response.data.daily.temperature_2m_max
            }); 
            
          setHoulry({
            time: response.data.hourly.time, 
            temp: response.data.hourly.temperature_2m,
            currentTime: response.data.current.time
        })
     return {
          currentTemp: response.data.current.temperature_2m, 
          currentTime: response.data.current.time, 
          weather_code: response.data.current.weather_code, 
          apparent_temperature: response.data.current.apparent_temperature,
          relative_humidity_2m: response.data.current.relative_humidity_2m, 
          wind_speed_10m: response.data.current.wind_speed_10m, 
          precipitation: response.data.current.precipitation,
     }

  }

  return (
    
    <Suspense fallback={<div>Loadding...</div>}>
        <div className="frame" role="application">
        
          <Header />
          <SearchBar  onSelect={(value) => onSearchCity(value)}/>
          <div className="content">
            <main>
              <MainCard current={current} daily={daily} />
            </main>

            <Sidebar hourly={hourly} />
          </div>
          <Loader />
        </div>
    </Suspense>
  );
}
