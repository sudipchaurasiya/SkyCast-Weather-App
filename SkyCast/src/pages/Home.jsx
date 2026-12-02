import { useEffect, useState } from "react";
import {
  cityList,
  getWeather,
  getWeatherDescription,
  getWeatherIcon,
} from "../services/weatherService";

function Home() {
  const [city, setCity] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  const [unit, setUnit] = useState(
    () => localStorage.getItem("temperatureUnit") || "C"
  );

  // Save the selected temperature unit.
  useEffect(() => {
    localStorage.setItem("temperatureUnit", unit);
  }, [unit]);

  // Fetch weather when the page opens or city changes.
  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError("");

      try {
        const result = await getWeather(city, controller.signal);
        setWeather(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            "Weather information could not be loaded. Please try again."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadWeather();

    return () => controller.abort();
  }, [city, retry]);

  // Convert Celsius to Fahrenheit when required.
  const temperature = weather
    ? unit === "C"
      ? Math.round(weather.temperature)
      : Math.round((weather.temperature * 9) / 5 + 32)
    : null;

  // Open-Meteo returns the selected city's local observation time.
  const formattedTime = weather
    ? weather.time.replace("T", " ")
    : "";

  const observationTime = weather
    ? weather.time.split("T")[1]
    : "";

  return (
    <main className="weather-page">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">YOUR PERSONAL WEATHER SPACE</p>
          <h1>Weather beyond your window.</h1>
          <p className="welcome-description">
            A little forecast can make a big difference to your day.
          </p>
        </div>

        <div className="city-control">
          <label htmlFor="city-select">Explore a city</label>

          <select
            id="city-select"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            {cityList.map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>
        </div>
      </section>

      {loading && (
        <div className="status-message" role="status">
          <span className="loading-dot"></span>
          Getting the latest weather for {city}...
        </div>
      )}

      {error && (
        <div className="error-message" role="alert">
          <p>{error}</p>

          <button onClick={() => setRetry((value) => value + 1)}>
            Try again
          </button>
        </div>
      )}

      {!loading && !error && weather && (
        <>
          <section className="weather-hero">
            <div className="hero-content">
              <div className="hero-location">
                <span className="location-pin">⌖</span>
                <span>{city}</span>
                <span className="live-label">LIVE WEATHER</span>
              </div>

              <p className="weather-date">{formattedTime}</p>

              <div className="temperature-row">
                <h2>{temperature}°</h2>

                <div className="unit-switch" aria-label="Temperature unit">
                  <button
                    className={unit === "C" ? "selected" : ""}
                    onClick={() => setUnit("C")}
                    aria-pressed={unit === "C"}
                  >
                    °C
                  </button>

                  <button
                    className={unit === "F" ? "selected" : ""}
                    onClick={() => setUnit("F")}
                    aria-pressed={unit === "F"}
                  >
                    °F
                  </button>
                </div>
              </div>

              <p className="weather-condition">
                {getWeatherDescription(weather.weatherCode)}
              </p>

              <p className="weather-note">
                Here's what the sky looks like in {city} right now.
              </p>
            </div>

            <div className="hero-weather-icon" aria-hidden="true">
              {getWeatherIcon(weather.weatherCode, weather.isDay)}
            </div>

            <div className="hero-decoration decoration-one"></div>
            <div className="hero-decoration decoration-two"></div>
          </section>

          <section className="details-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">AT A GLANCE</p>
                <h2>Today's conditions</h2>
              </div>

              <span className="updated-label">
                Current observations
              </span>
            </div>

            <div className="details-grid">
              <article className="detail-card">
                <div className="detail-icon humidity-icon">◌</div>
                <p>Humidity</p>
                <h3>{weather.humidity}%</h3>
                <span>Moisture in the air</span>
              </article>

              <article className="detail-card">
                <div className="detail-icon sky-icon">☁</div>
                <p>Sky condition</p>
                <h3>{getWeatherDescription(weather.weatherCode)}</h3>
                <span>Based on current weather data</span>
              </article>

              <article className="detail-card">
                <div className="detail-icon time-icon">◷</div>
                <p>Local observation</p>
                <h3>{observationTime}</h3>
                <span>Local time in {city}</span>
              </article>
            </div>
          </section>

          <p className="weather-source">
            Weather information provided by Open-Meteo.
          </p>
        </>
      )}
    </main>
  );
}

export default Home;
