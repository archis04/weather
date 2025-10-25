import React, { useState, useEffect } from "react";
import Navbar from "../src/components/navbar";
import MainWeatherCard from "../src/components/mainweathercard";
import FiveDayForecast from "../src/components/fiveday";
import TodayHighlights from "../src/components/todayhighlights";
import axios from "axios";

const WeatherDashboard = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState("London");
  const [airQualityData, setAirQualityData] = useState(null);
  const [fiveDayForecast, setFiveDayForecast] = useState(null);
  const [error, setError] = useState(""); // For UI error message

  useEffect(() => {
    fetchWeatherData(city);
  }, [city]);

  // Fetch AQICN AQI
  const fetchAirQualityData = (city) => {
    const TOKEN = import.meta.env.VITE_AQI_TOKEN; // AQICN API token
    axios
      .get(`https://api.waqi.info/feed/${city}/?token=${TOKEN}`)
      .then((res) => {
        if (res.data.status === "ok") {
          setAirQualityData(res.data.data); // AQI data from AQICN
        } else {
          console.error("AQICN API Error:", res.data.data);
        }
      })
      .catch((error) => console.error("Error fetching AQICN data:", error));
  };

  const fetchWeatherData = (city) => {
    const API_KEY = import.meta.env.VITE_API_KEY;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`)
      .then((response) => {
        if (!response.ok) throw new Error("City not found");
        return response.json();
      })
      .then((data) => {
        if (!data || !data.coord) throw new Error("Invalid data received from API");

        setError(""); // Reset error on success
        setWeatherData(data);

        // Fetch AQI for current city
        fetchAirQualityData(city);

        // Fetch 5-day forecast
        axios
          .get(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`)
          .then((res) => setFiveDayForecast(res.data))
          .catch((err) => console.error("Error fetching 5-day forecast:", err));
      })
      .catch((err) => {
        console.error(err.message);
        setError("City not found. Please enter a valid city.");
        setWeatherData(null);
        setAirQualityData(null);
        setFiveDayForecast(null);
      });
  };

  const handleSearch = (searchedCity) => setCity(searchedCity);

  return (
    <div>
      <Navbar onSearch={handleSearch} error={error} />
      {weatherData && airQualityData && (
        <div style={{ display: "flex", padding: "30px", gap: "20px" }}>
          <div style={{ flex: "1", marginRight: "10px" }}>
            <MainWeatherCard weatherData={weatherData} />
            <p style={{ fontWeight: 700, fontSize: "20px", marginTop: "20px" }}>5 Days Forecast</p>
            {fiveDayForecast && <FiveDayForecast forecastData={fiveDayForecast} />}
          </div>
          <div style={{ display: "flex", flexDirection: "column", flex: "0.5", gap: "20px" }}>
            <TodayHighlights weatherData={weatherData} airQualityData={airQualityData} />
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherDashboard;
