// import axios from "axios";
import { useRef, useState } from "react";
import "../components/MyWeatherApp.css";
import { useEffect } from "react";

const MyWeatherApp = () => {
  const [weather, setWeather] = useState(null);
  const inputCity = useRef();
  // const [location, setLocation] = useState("New York");
  const API_KEY = "57daa1fc8bf555f4b505b6f2f3b865b1";
  const feachWeather = async (city) => {
    // const res = await axios.get(
    //   `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    // );

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );
    const data = await res.json();
    console.log(data);
    setWeather({
      temp: Math.floor(data.main.temp),
      cityName: data.name,
      wind: data.wind.speed,
      humidity: data.main.humidity,
      icon: data.weather[0].icon,
    });
  };
  useEffect(() => {
    feachWeather("Addis Ababa");
  }, []);

  // console.log(weather);

  // const handleChange = (e) => {
  //   setLocation(e.target.value);
  // };
  return (
    <div className="MyWeatherApp">
      <div className="search_Bar">
        <input
          type="text"
          ref={inputCity}
          // value={location}
          // onChange={handleChange}
          placeholder="enter city name"
        />
        <button onClick={() => feachWeather(inputCity.current.value)}>
          Search
        </button>
      </div>
      <img src={weather?.icon} alt="" />
      <div className="weather_info">
        <div className="col1">
          <h1>Temp{weather?.temp}</h1>
          <h4>cityName:{weather?.cityName}</h4>
        </div>
        <div className="col2">
          <h4>WindSpeed{weather?.wind}</h4>
          <h3>humidity{weather?.humidity}</h3>
        </div>
      </div>
    </div>
  );
};

export default MyWeatherApp;
