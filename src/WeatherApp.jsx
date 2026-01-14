import SearchBox from "./SearchBox.jsx";
import InfoBox from "./InfoBox";
import { useState } from "react";
import './WeatherApp.css';
export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        City:"",
        temp:"",
        tempMin:"",
        tempMax:"",
        humidity:"",
        pressure:"",
        feelsLike:"",
        weather:"",
    });

    let updateWeatherInfo = (info) => {
        setWeatherInfo(info);
    }
  return (
    <div style={{ textAlign:"center"}} className="WeatherApp">
      <h1>Welcome to WeatherApp</h1>
      <SearchBox updateInfo={updateWeatherInfo}/>
      <InfoBox info={weatherInfo}/>

    </div>
  )
}