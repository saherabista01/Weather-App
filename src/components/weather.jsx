import React, { useState } from "react";
import axios from "axios";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const API_KEY = "bcdc8817b48dc644399ddd19d497a5d3"; 

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    try {
      const response = await axios.get(
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`


);

      setWeather(response.data);
      setError("");
    } catch (err) {
      setError("City not found. Try again!");
      setWeather(null);
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md w-80">
      <h1 className="text-xl font-bold mb-4 text-center">🌤️ Weather Updates</h1>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />
      <button
      onClick={getWeather}
        className="w-full bg-blue-500 text-black p-2 rounded hover:bg-blue-600"
      >
        Get Weather
      </button>

      {error && <p className="text-red-500 mt-4 text-center">{error}</p>}

      {weather && (
        <div className="mt-4 bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold">{weather.name}</h2>
          <p>Temperature: {weather.main.temp} °C</p>
          <p>Weather: {weather.weather[0].description}</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
