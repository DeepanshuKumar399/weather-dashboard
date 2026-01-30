import React from 'react';

const ForecastChart = ({ forecast }) => {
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
    <div className="forecast-chart">
      <h3>📅 5-Day Forecast</h3>
      <div className="forecast-items">
        {forecast?.map((day, index) => (
          <div key={index} className="forecast-item">
            <div className="forecast-day">{day.date}</div>
            <div className="forecast-icon">{getWeatherIcon(day.description)}</div>
            <div className="forecast-temp">{day.temp}°C</div>
            <div className="forecast-desc">{day.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastChart;