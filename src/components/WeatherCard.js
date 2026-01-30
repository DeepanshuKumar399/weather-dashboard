import React from 'react';
import '../styles/WeatherCard.css';

const WeatherCard = ({ weather }) => {
  const getWeatherIcon = (description) => {
    const desc = description?.toLowerCase() || '';
    if (desc.includes('clear') || desc.includes('sunny')) return '☀️';
    if (desc.includes('cloud')) return '☁️';
    if (desc.includes('rain')) return '🌧️';
    if (desc.includes('snow')) return '❄️';
    if (desc.includes('thunder')) return '⛈️';
    if (desc.includes('mist') || desc.includes('fog')) return '🌫️';
    return '🌤️';
  };

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2>{weather?.location}</h2>
        <div className="weather-icon">{getWeatherIcon(weather?.description)}</div>
      </div>
      <div className="temperature">{weather?.temperature}°C</div>
      <div className="description">{weather?.description}</div>
      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-icon">💧</span>
          <span>Humidity: {weather?.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">💨</span>
          <span>Wind: {weather?.windSpeed} m/s</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
