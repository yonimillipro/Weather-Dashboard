// src/Weather.js
import { useState } from "react";

import "./Weather.css";

const Weather = () => {
  const [city, setCity] = useState(""); // Keep this empty initially
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const API_KEY = "57daa1fc8bf555f4b505b6f2f3b865b1";

  const fetchWeather = async () => {
    try {
      const response = await fetch(
        ` https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      if (!response.ok) {
        throw new Error("City not found");
      }
      const data = await response.json();
      setWeather(data);
      setError(null); // Clear any previous errors
    } catch (error) {
      setError(error.message);
      setWeather(null); // Clear previous weather data
    }
  };

  const handleSearchClick = () => {
    if (city.trim() !== "") {
      fetchWeather();
    }
  };

  const handleCityChange = (event) => {
    setCity(event.target.value);
  };

  return (
    <div className="weather-container">
      <h1>Weather App</h1>
      <input
        type="text"
        value={city}
        onChange={handleCityChange}
        placeholder="Enter city"
      />
      <button onClick={handleSearchClick}>Search</button>
      {error && <p className="error">{error}</p>}
      {weather && (
        <div className="weather-info">
          <h2>{weather.name}</h2>
          <p>{weather.weather[0].description}</p>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
};

export default Weather;

// import React, { useState, useEffect } from "react";
// import './WeatherApp.css';

// const WeatherApp = () => {
//   const [city, setCity] = useState(""); // Keep this empty initially
//   const [weather, setWeather] = useState(null);
//   const [error, setError] = useState(null);

//   const API_KEY = "YOUR_API_KEY";

//   const fetchWeather = async () => {
//     try {
//       const response = await fetch(
//         https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric
//       );
//       if (!response.ok) {
//         throw new Error("City not found");
//       }
//       const data = await response.json();
//       setWeather(data);
//       setError(null); // Clear any previous errors
//     } catch (error) {
//       setError(error.message);
//       setWeather(null); // Clear previous weather data
//     }
//   };

//   const handleSearchClick = () => {
//     if (city.trim() !== "") {
//       fetchWeather();
//     }
//   };

//   const handleCityChange = (event) => {
//     setCity(event.target.value);
//   };

//   return (
//     <div className="weather-container">
//       <h1>Weather App</h1>
//       <input
//         type="text"
//         value={city}
//         onChange={handleCityChange}
//         placeholder="Enter city"
//       />
//       <button onClick={handleSearchClick}>Search</button>
//       {error && <p className="error">{error}</p>}
//       {weather && (
//         <div className="weather-info">
//           <h2>{weather.name}</h2>
//           <p>{weather.weather[0].description}</p>
//           <p>Temperature: {weather.main.temp}°C</p>
//           <p>Humidity: {weather.main.humidity}%</p>
//           <p>Wind: {weather.wind.speed} m/s</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default WeatherApp;
