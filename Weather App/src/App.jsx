import React, { useState, useEffect } from "react";
import "./App.css";
import thunder from "./assets/thunder.png";
import rain from "./assets/rain_with_cloud.png";
import tornado from "./assets/Tornado.png";
import sun from "./assets/sun.png";

function App() {
  const [city, setCity] = useState("Delhi");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const currentDate = new Date();

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const formattedDate = `${months[currentDate.getMonth()]} ${currentDate.getDate()}, ${currentDate.getFullYear()}`;

  const API_KEY = "379a5d64f205b0294e6b0b589efbcf2f";

  // 🔥 FETCH WEATHER
  const fetchWeatherData = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );

      const data = await response.json();

      // ❗ Error handling
      if (data.cod === "404") {
        alert("City not found ❌");
        setWeatherData(null);
        setLoading(false);
        return;
      }

      setWeatherData(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      setLoading(false);
    }
  };

  // 🔄 Load default city
  useEffect(() => {
    fetchWeatherData();
  }, []);

  const handleInputChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    fetchWeatherData();
  };

  // 🌤️ ICON (SAFE)
  const getWeatherIconUrl = (main) => {
    switch (main) {
      case "Clouds":
        return thunder;
      case "Rain":
        return rain;
      case "Mist":
        return tornado;
      case "Haze":
        return sun;
      default:
        return sun;
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1 className="container_date">{formattedDate}</h1>

        {/* 🔄 LOADING */}
        {loading && <h2>Loading... ⏳</h2>}

        {/* ✅ DATA */}
        {!loading && weatherData && (
          <div className="weather_data">
            <h2 className="container_city">{weatherData?.name}</h2>

            <img
              className="container_img"
              src={getWeatherIconUrl(weatherData?.weather?.[0]?.main)}
              width="180px"
              alt="Weather Icon"
            />

            <h2 className="container_degree">{weatherData?.main?.temp}°C</h2>

            <h2 className="country_per">{weatherData?.weather?.[0]?.main}</h2>

            {/* 🔍 SEARCH */}
            <form className="form" onSubmit={handleSubmit}>
              <input
                type="text"
                className="input"
                placeholder="Enter city name"
                value={city}
                onChange={handleInputChange}
                required
              />
              <button type="submit">Search</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
