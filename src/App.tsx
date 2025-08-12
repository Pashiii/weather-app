import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import type { WeatherData } from "./types/weather";
import axios from "axios";

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [showWeather, setShowWeather] = useState(false);
  const [error, setError] = useState("");
  const fetchWeather = async (city: string) => {
    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
      const data = await axios.get<WeatherData>(url);
      setWeather(data.data);
      setError("");
      setShowWeather(true);
    } catch (error) {
      setError("City not found. Try Again");
      setWeather(null);
    }
  };
  return (
    <div className="bg-[url('./assets/images/background.jpg')] h-[100vh] bg-cover font-mono">
      {showWeather == false ? (
        <SearchBar onSearch={fetchWeather} error={error} />
      ) : (
        <>
          {weather && (
            <WeatherCard data={weather} setShowWeather={setShowWeather} />
          )}
        </>
      )}
    </div>
  );
}

export default App;
