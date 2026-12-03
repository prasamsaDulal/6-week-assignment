
import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherService";

function Home() {
  const [city, setCity] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load saved temperature unit from Local Storage
  const [unit, setUnit] = useState(() => {
    return localStorage.getItem("temperatureUnit") || "C";
  });

  // Fetch weather whenever the selected city changes
  useEffect(() => {
    let ignore = false;

    const fetchWeather = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getWeather(city);

        if (!ignore) {
          setWeather(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
          setWeather(null);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchWeather();

    return () => {
      ignore = true;
    };
  }, [city]);

  // Save temperature preference
  useEffect(() => {
    localStorage.setItem("temperatureUnit", unit);
  }, [unit]);

  // Convert Celsius to Fahrenheit
  const displayTemperature = (temperature) => {
    if (unit === "F") {
      return (temperature * 9 / 5 + 32).toFixed(1);
    }

    return temperature.toFixed(1);
  };

  return (
    <div className="home-container">
      <h1>Weather Dashboard</h1>
      <p className="subtitle">
        Check live weather conditions around the world.
      </p>

      <div className="controls">
        <label htmlFor="city">Select a City:</label>

        <select
          id="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="Kathmandu">Kathmandu</option>
          <option value="London">London</option>
          <option value="Tokyo">Tokyo</option>
          <option value="New York">New York</option>
          <option value="Dubai">Dubai</option>
        </select>

        <button
          className="unit-button"
          onClick={() => setUnit(unit === "C" ? "F" : "C")}
        >
          Switch to °{unit === "C" ? "F" : "C"}
        </button>
      </div>

      {loading && <p>Loading weather data...</p>}

      {error && <p className="error">{error}</p>}

      {weather && !loading && !error && (
        <div className="weather-card">
          <h2>{weather.city}</h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.condition}
          />

          <h1>
            {displayTemperature(weather.temperature)}°{unit}
          </h1>

          <p className="condition">
            {weather.condition}
          </p>

          <div className="weather-details">
            <div>
              <h3>{weather.humidity}%</h3>
              <p>Humidity</p>
            </div>

            <div>
              <h3>{weather.condition}</h3>
              <p>Conditions</p>
            </div>
          </div>
        </div>
      )}

      <p className="preference">
        Temperature preference: °{unit}
      </p>
    </div>
  );
}

export default Home;
