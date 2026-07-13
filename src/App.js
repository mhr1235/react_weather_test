import React, { useState } from 'react';
import './App.css';

function App() {
  const [location, setLocation] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!location.trim()) {
      setError('Please enter a location');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      // Using Open-Meteo API to get weather data
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.40&current_weather=true`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch weather data');
      }
      
      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Function to convert Celsius to Fahrenheit
  const celsiusToFahrenheit = (celsius) => {
    return (celsius * 9/5) + 32;
  };

  // Simple fallback background styling
  const getBackgroundStyle = () => {
    if (!weatherData) {
      return {
        backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      };
    }
    
    // Map weather codes to background colors for fallback
    const weatherCode = weatherData.current_weather.weathercode;
    const backgroundColors = {
      0: 'linear-gradient(135deg, #87CEEB 0%, #E0F7FA 100%)', // Clear sky - sky blue
      1: 'linear-gradient(135deg, #87CEEB 0%, #E0F7FA 100%)', // Mainly clear - sky blue
      2: 'linear-gradient(135deg, #B0C4DE 0%, #E0F7FA 100%)', // Partly cloudy - light blue
      3: 'linear-gradient(135deg, #708090 0%, #A9A9A9 100%)', // Overcast - gray
      45: 'linear-gradient(135deg, #708090 0%, #C0C0C0 100%)', // Fog - gray
      48: 'linear-gradient(135deg, #708090 0%, #C0C0C0 100%)', // Depositing rime fog - gray
      51: 'linear-gradient(135deg, #B0C4DE 0%, #E0F7FA 100%)', // Light drizzle - light blue
      53: 'linear-gradient(135deg, #B0C4DE 0%, #E0F7FA 100%)', // Moderate drizzle - light blue
      55: 'linear-gradient(135deg, #B0C4DE 0%, #E0F7FA 100%)', // Dense drizzle - light blue
      56: 'linear-gradient(135deg, #B0C4DE 0%, #E0F7FA 100%)', // Light freezing drizzle - light blue
      57: 'linear-gradient(135deg, #B0C4DE 0%, #E0F7FA 100%)', // Dense freezing drizzle - light blue
      61: 'linear-gradient(135deg, #4682B4 0%, #B0C4DE 100%)', // Slight rain - steel blue
      63: 'linear-gradient(135deg, #4682B4 0%, #B0C4DE 100%)', // Moderate rain - steel blue
      65: 'linear-gradient(135deg, #4682B4 0%, #B0C4DE 100%)', // Heavy rain - steel blue
      66: 'linear-gradient(135deg, #4682B4 0%, #B0C4DE 100%)', // Light freezing rain - steel blue
      67: 'linear-gradient(135deg, #4682B4 0%, #B0C4DE 100%)', // Heavy freezing rain - steel blue
      71: 'linear-gradient(135deg, #F5F5F5 0%, #E0E0E0 100%)', // Slight snow fall - light gray
      73: 'linear-gradient(135deg, #F5F5F5 0%, #E0E0E0 100%)', // Moderate snow fall - light gray
      75: 'linear-gradient(135deg, #F5F5F5 0%, #E0E0E0 100%)', // Heavy snow fall - light gray
      77: 'linear-gradient(135deg, #F5F5F5 0%, #E0E0E0 100%)', // Snow grains - light gray
      80: 'linear-gradient(135deg, #4682B4 0%, #B0C4DE 100%)', // Slight rain showers - steel blue
      81: 'linear-gradient(135deg, #4682B4 0%, #B0C4DE 100%)', // Moderate rain showers - steel blue
      82: 'linear-gradient(135deg, #4682B4 0%, #B0C4DE 100%)', // Violent rain showers - steel blue
      85: 'linear-gradient(135deg, #F5F5F5 0%, #E0E0E0 100%)', // Slight snow showers - light gray
      86: 'linear-gradient(135deg, #F5F5F5 0%, #E0E0E0 100%)', // Heavy snow showers - light gray
      95: 'linear-gradient(135deg, #4169E1 0%, #87CEEB 100%)', // Thunderstorm - blue
      96: 'linear-gradient(135deg, #4169E1 0%, #87CEEB 100%)', // Thunderstorm with slight hail - blue
      99: 'linear-gradient(135deg, #4169E1 0%, #87CEEB 100%)'  // Thunderstorm with heavy hail - blue
    };

    const background = backgroundColors[weatherCode] || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    
    return {
      backgroundImage: background
    };
  };

  return (
    <div className="App">
      <header 
        className="App-header"
        style={getBackgroundStyle()}
      >
        <h1>Weather App</h1>
        <form onSubmit={handleSearch}>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter city name"
            className="search-input"
          />
          <button type="submit" className="search-button">
            {loading ? 'Loading...' : 'Get Weather'}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {weatherData && (
          <div className="weather-info">
            <h2>Current Weather</h2>
            <div className="weather-details">
              <p>Temperature: {celsiusToFahrenheit(weatherData.current_weather.temperature).toFixed(1)}°F</p>
              <p>Wind Speed: {weatherData.current_weather.windspeed} km/h</p>
              <p>Wind Direction: {weatherData.current_weather.winddirection}°</p>
              <p>Weather Code: {weatherData.current_weather.weathercode}</p>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;