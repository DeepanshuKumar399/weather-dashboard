import React, { useState } from 'react';
import './styles/App.css';
import WeatherCard from './components/WeatherCard';
import ForecastChart from './components/ForecastChart';
import SearchBar from './components/SearchBar';
import { getWeatherByCity, getForecastByCity } from './services/weatherService';

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (city) => {
    setLoading(true);
    setError('');
    
    try {
      const weatherData = await getWeatherByCity(city);
      const forecastData = await getForecastByCity(city);
      
      setWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Weather App</h1>
      <SearchBar onSearch={handleSearch} />
      {loading && <div>Loading...</div>}
      {error && <div className="error">{error}</div>}
      {weather && <WeatherCard weather={weather} />}
      {forecast.length > 0 && <ForecastChart forecast={forecast} />}
    </div>
  );
}

export default App;
