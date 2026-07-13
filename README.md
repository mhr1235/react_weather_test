# Weather App

This is a React application that fetches weather data from the Open-Meteo API.

## Features
- Search for weather by location
- Display current weather conditions
- Show temperature, humidity, wind speed and other details

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm start
   ```

3. Build for production:
   ```
   npm run build
   ```

## How It Works

This app uses the Open-Meteo API to retrieve weather data. Currently, it's hardcoded to show weather for Berlin, Germany (latitude: 52.52, longitude: 13.40). 

To make it fully functional with user input:
- You would need to implement geocoding to convert city names to coordinates
- Add proper error handling for invalid locations
- Enhance the UI with more weather details

## API Reference

The app uses the Open-Meteo Forecast API:
- Endpoint: `https://api.open-meteo.com/v1/forecast`
- Parameters: latitude, longitude, current_weather=true