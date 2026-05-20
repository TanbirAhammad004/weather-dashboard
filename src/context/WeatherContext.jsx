import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  fetchCurrentWeather,
  fetchForecast,
  fetchCountryInfo,
  fetchCityImage,
  processDailyForecast,
} from '../utils/api';

const WeatherContext = createContext(null);

const HISTORY_KEY = 'weather_search_history';
const MAX_HISTORY = 10;

export const WeatherProvider = ({ children }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [hourlyForecast, setHourlyForecast] = useState([]);
  const [countryInfo, setCountryInfo] = useState(null);
  const [cityImage, setCityImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchHistory, setSearchHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [activeCity, setActiveCity] = useState(null);

  const saveHistory = useCallback((city) => {
    setSearchHistory((prev) => {
      const filtered = prev.filter((c) => c.toLowerCase() !== city.toLowerCase());
      const updated = [city, ...filtered].slice(0, MAX_HISTORY);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    localStorage.removeItem(HISTORY_KEY);
    setSearchHistory([]);
  }, []);

  const searchCity = useCallback(
    async (city) => {
      if (!city?.trim()) return;
      setLoading(true);
      setError(null);
      setActiveCity(city);

      try {
        // Parallel fetches for speed
        const [weather, forecastData] = await Promise.all([
          fetchCurrentWeather(city),
          fetchForecast(city),
        ]);

        setWeatherData(weather);
        setForecast(processDailyForecast(forecastData.list));
        setHourlyForecast(forecastData.list.slice(0, 8));

        // Non-blocking secondary fetches
        const countryCode = weather.sys?.country;
        if (countryCode) {
          fetchCountryInfo(countryCode)
            .catch(() => fetchCountryInfo(weather.name))
            .then(setCountryInfo)
            .catch(() => setCountryInfo(null));
        }

        fetchCityImage(city).then(setCityImage);
        saveHistory(weather.name);
      } catch (err) {
        if (err.response?.status === 404) {
          setError(`City "${city}" not found. Please check the spelling and try again.`);
        } else if (err.code === 'ERR_NETWORK') {
          setError('No internet connection. Please check your network and try again.');
        } else if (err.response?.status === 401) {
          setError('Invalid API key. Please check your OpenWeatherMap API key.');
        } else {
          setError('Something went wrong. Please try again later.');
        }
        setWeatherData(null);
        setForecast([]);
        setHourlyForecast([]);
        setCountryInfo(null);
      } finally {
        setLoading(false);
      }
    },
    [saveHistory]
  );

  return (
    <WeatherContext.Provider
      value={{
        weatherData,
        forecast,
        hourlyForecast,
        countryInfo,
        cityImage,
        loading,
        error,
        searchHistory,
        activeCity,
        searchCity,
        clearHistory,
        setError,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = () => {
  const ctx = useContext(WeatherContext);
  if (!ctx) throw new Error('useWeather must be used inside WeatherProvider');
  return ctx;
};
