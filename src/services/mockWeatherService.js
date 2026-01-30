// Mock weather service for testing
export const getWeatherByCity = async (city) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const mockData = {
    'mohali': { location: 'Mohali', temperature: 28, description: 'Clear sky', humidity: 65, windSpeed: 3.2 },
    'delhi': { location: 'Delhi', temperature: 32, description: 'Hazy', humidity: 70, windSpeed: 2.1 },
    'mumbai': { location: 'Mumbai', temperature: 30, description: 'Partly cloudy', humidity: 80, windSpeed: 4.5 },
    'bangalore': { location: 'Bangalore', temperature: 25, description: 'Pleasant', humidity: 60, windSpeed: 2.8 }
  };
  
  const cityKey = city.toLowerCase();
  if (mockData[cityKey]) {
    return mockData[cityKey];
  }
  
  // Default mock data for any city
  return {
    location: city,
    temperature: 25,
    description: 'Sunny',
    humidity: 65,
    windSpeed: 3.0
  };
};

export const getForecastByCity = async (city) => {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return [
    { date: 'Mon', temp: 26, description: 'Sunny' },
    { date: 'Tue', temp: 28, description: 'Partly cloudy' },
    { date: 'Wed', temp: 24, description: 'Rainy' },
    { date: 'Thu', temp: 27, description: 'Clear' },
    { date: 'Fri', temp: 29, description: 'Hot' }
  ];
};