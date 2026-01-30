const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || '1149ea6e550e3962cfae8ed8ebf14de1';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const getWeatherByCity = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const data = await response.json();
    
    if (response.ok) {
      return {
        location: data.name,
        temperature: Math.round(data.main.temp),
        description: data.weather[0].description,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed
      };
    } else {
      if (data.cod === 401) {
        throw new Error('Invalid API key. Please get a valid key from openweathermap.org');
      }
      throw new Error(data.message || 'City not found');
    }
  } catch (error) {
    if (error.message.includes('API key')) {
      throw error;
    }
    throw new Error('Failed to fetch weather data. Check your internet connection.');
  }
};

export const getForecastByCity = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );
    const data = await response.json();
    
    if (response.ok) {
      return data.list.slice(0, 5).map(item => ({
        date: new Date(item.dt * 1000).toLocaleDateString('en', { weekday: 'short' }),
        temp: Math.round(item.main.temp),
        description: item.weather[0].description
      }));
    } else {
      if (data.cod === 401) {
        throw new Error('Invalid API key. Please get a valid key from openweathermap.org');
      }
      throw new Error(data.message || 'City not found');
    }
  } catch (error) {
    if (error.message.includes('API key')) {
      throw error;
    }
    throw new Error('Failed to fetch forecast data. Check your internet connection.');
  }
};