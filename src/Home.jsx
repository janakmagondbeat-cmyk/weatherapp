
import axios from "axios";
import { useState, useEffect } from "react";
import "./App.css";

function Home() {
    const [weatherData, setWeatherData] = useState(null);
    const [city, setCity] = useState("Kathmandu,NP");
    const [unit, setUnit] = useState(() => localStorage.getItem("unit") || "metric");
    const [darkTheme, setDarkTheme] = useState(false);
    const [error, setError] = useState("");

    // Fetch weather data
    useEffect(() => {
        async function fetchWeather() {
            try {
                setError("");
                setWeatherData(null);

                const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

                if (!apiKey) {
                    throw new Error("API key not found. Please check your .env file.");
                }

                const response = await axios.get(
                    "https://api.openweathermap.org/data/2.5/weather",
                    {
                        params: {
                            q: city,
                            appid: apiKey,
                            units: "metric"
                        }
                    }
                );

                setWeatherData(response.data);

            } catch (error) {
                console.error(
                    "Weather API Error:",
                    error.response?.data || error.message
                );

                setError(
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to load weather information."
                );
            }
        }

        fetchWeather();
    }, [city]);

    // Change unit and save to localStorage
    const handleUnitChange = () => {
        const newUnit = unit === "metric" ? "imperial" : "metric";
        setUnit(newUnit);
        localStorage.setItem("unit", newUnit);
    };

    // Convert temperature
    function convertTemp(temp) {
        if (unit === "metric") {
            return temp.toFixed(1);
        } else {
            return (temp * 9 / 5 + 32).toFixed(1);
        }
    }

    return (
        <div className={`app-shell ${darkTheme ? "dark-theme" : ""}`}>

            <header className="app-header">
                <h1>Weather App</h1>

                <button onClick={() => setDarkTheme(!darkTheme)}>
                    {darkTheme ? "Light theme" : "Dark theme"}
                </button>
            </header>

            {/* Select City */}
            <select
                className="city-select"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            >
                <option value="Kathmandu,NP">Kathmandu</option>
                <option value="Pokhara,NP">Pokhara</option>
                <option value="Biratnagar,NP">Biratnagar</option>
                <option value="Birgunj,NP">Birgunj</option>
                <option value="Bharatpur,NP">Bharatpur</option>
            </select>

            {/* Temperature */}
            <div className="temperature-row">
                <h2>
                    Temperature: {weatherData
                        ? convertTemp(weatherData.main.temp)
                        : "--"}°{unit === "metric" ? "C" : "F"}
                </h2>

                <button onClick={handleUnitChange}>
                    °{unit === "metric" ? "F" : "C"}
                </button>
            </div>

            {/* Error Message */}
            {error && <p className="error-message">{error}</p>}

            {/* Weather Details */}
            {weatherData && (
                <section className="weather-details">

                    <p className="weather-description">
                        {weatherData.weather[0].description}
                    </p>

                    <dl className="weather-grid">

                        <div className="weather-item">
                            <dt>Feels like</dt>
                            <dd>
                                {convertTemp(weatherData.main.feels_like)}°
                                {unit === "metric" ? "C" : "F"}
                            </dd>
                        </div>

                        <div className="weather-item">
                            <dt>Humidity</dt>
                            <dd>{weatherData.main.humidity}%</dd>
                        </div>

                        <div className="weather-item">
                            <dt>Wind speed</dt>
                            <dd>
                                {unit === "metric"
                                    ? weatherData.wind.speed.toFixed(1)
                                    : (weatherData.wind.speed * 2.23694).toFixed(1)}
                                {unit === "metric" ? " m/s" : " mph"}
                            </dd>
                        </div>

                        <div className="weather-item">
                            <dt>Pressure</dt>
                            <dd>{weatherData.main.pressure} hPa</dd>
                        </div>

                        <div className="weather-item">
                            <dt>Cloud cover</dt>
                            <dd>{weatherData.clouds.all}%</dd>
                        </div>

                    </dl>
                </section>
            )}

        </div>
    );
}

export default Home;
