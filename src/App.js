import React, { useState } from 'react';
import './App.css';

function App() {
  const [location, setLocation] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [resolvedLocation, setResolvedLocation] = useState('');
  const [backgroundImage, setBackgroundImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchJson = async (url) => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(url, { signal: controller.signal });

      if (!response.ok) {
        throw new Error('The weather service is currently unavailable');
      }
      
      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!location.trim()) {
      setError('Please enter a location');
      return;
    }

    setLoading(true);
    setError('');
    setWeatherData(null);
    setResolvedLocation('');
    
    try {
      const geocodingData = await fetchJson(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location.trim())}&count=1&language=en&format=json`
      );

      if (!geocodingData.results?.length) {
        throw new Error('City not found. Try including the state or country.');
      }

      const place = geocodingData.results[0];
      const data = await fetchJson(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current_weather=true`
      );

      setResolvedLocation(
        [place.name, place.admin1, place.country].filter(Boolean).join(', ')
      );
      setBackgroundImage(
        `https://picsum.photos/seed/${encodeURIComponent(`${place.name}-${Date.now()}`)}/1920/1080`
      );
      setWeatherData(data);
    } catch (err) {
      setError(
        err.name === 'AbortError'
          ? 'The weather request timed out. Please try again.'
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  // Function to convert Celsius to Fahrenheit
  const celsiusToFahrenheit = (celsius) => {
    return (celsius * 9/5) + 32;
  };

  const getBackgroundStyle = () => {
    if (!backgroundImage) {
      return {
        backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      };
    }

    return {
      backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.48), rgba(0, 0, 0, 0.48)), url("${backgroundImage}")`,
      backgroundPosition: 'center',
      backgroundSize: 'cover'
    };
  };

  return (
    <div className="App">
      <header 
        className="App-header"
        style={getBackgroundStyle()}
      >
        <h1><span id="gradient-title">Weather App</span></h1>
        <form onSubmit={handleSearch}>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter city name"
            className="search-input"
          />
          <button type="submit" className="search-button" disabled={loading}>
            {loading ? 'Loading...' : 'Get Weather'}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {weatherData && weatherData.current_weather && (
          <div className="weather-info">
            <h2>Current Weather in {resolvedLocation}</h2>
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
