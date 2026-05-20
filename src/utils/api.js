import axios from 'axios';
import {
  OPENWEATHER_API_KEY,
  OPENWEATHER_BASE_URL,
  OPENWEATHER_GEO_URL,
  REST_COUNTRIES_BASE_URL,
  UNSPLASH_API_KEY,
  UNSPLASH_BASE_URL,
} from '../constants';

// City name autocomplete (OpenWeather Geocoding API)
export const fetchCitySuggestions = async (query, signal) => {
  const res = await axios.get(`${OPENWEATHER_GEO_URL}/direct`, {
    params: {
      q: query,
      limit: 6,
      appid: OPENWEATHER_API_KEY,
    },
    signal,
  });
  return res.data;
};

export const formatCitySuggestion = (city) => {
  const parts = [city.name];
  if (city.state) parts.push(city.state);
  parts.push(city.country);
  return parts.join(', ');
};

export const cityToSearchQuery = (city) => `${city.name},${city.country}`;

// Fetch current weather
export const fetchCurrentWeather = async (city) => {
  const res = await axios.get(`${OPENWEATHER_BASE_URL}/weather`, {
    params: {
      q: city,
      appid: OPENWEATHER_API_KEY,
      units: 'metric',
    },
  });
  return res.data;
};

// Fetch 5-day / 3-hour forecast
export const fetchForecast = async (city) => {
  const res = await axios.get(`${OPENWEATHER_BASE_URL}/forecast`, {
    params: {
      q: city,
      appid: OPENWEATHER_API_KEY,
      units: 'metric',
    },
  });
  return res.data;
};

// Fetch country info from REST Countries
export const fetchCountryInfo = async (countryIdentifier) => {
  const byCode = typeof countryIdentifier === 'string' && countryIdentifier.length === 2;
  const endpoint = byCode
    ? `${REST_COUNTRIES_BASE_URL}/alpha/${encodeURIComponent(countryIdentifier)}`
    : `${REST_COUNTRIES_BASE_URL}/name/${encodeURIComponent(countryIdentifier)}`;

  const res = await axios.get(endpoint, {
    params: {
      fields: 'name,flags,capital,population,currencies,languages,region,subregion,timezones',
    },
  });

  return Array.isArray(res.data) ? res.data[0] : res.data;
};

// Fetch city image from Unsplash
export const fetchCityImage = async (city) => {
  try {
    const res = await axios.get(`${UNSPLASH_BASE_URL}/search/photos`, {
      params: {
        query: city,
        client_id: UNSPLASH_API_KEY,
        per_page: 1,
        orientation: 'landscape',
      },
    });
    return res.data.results[0]?.urls?.regular || null;
  } catch {
    return null;
  }
};

// Process 5-day forecast: compute one daily score with high/low values
export const processDailyForecast = (forecastList) => {
  const daily = {};

  forecastList.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const dayKey = date.toISOString().split('T')[0];
    const readingHigh = item.main.temp_max;
    const readingLow = item.main.temp_min;

    if (!daily[dayKey]) {
      daily[dayKey] = {
        representative: item,
        high: readingHigh,
        low: readingLow,
      };
    } else {
      const existingHour = new Date(daily[dayKey].representative.dt * 1000).getHours();
      const currentHour = date.getHours();
      if (Math.abs(currentHour - 12) < Math.abs(existingHour - 12)) {
        daily[dayKey].representative = item;
      }
      daily[dayKey].high = Math.max(daily[dayKey].high, readingHigh);
      daily[dayKey].low = Math.min(daily[dayKey].low, readingLow);
    }
  });

  return Object.values(daily)
    .slice(0, 5)
    .map((day) => ({
      ...day.representative,
      main: {
        ...day.representative.main,
        temp_max: day.high,
        temp_min: day.low,
      },
    }));
};

// Format date
export const formatDate = (dt, format = 'full') => {
  const date = new Date(dt * 1000);
  if (format === 'day') {
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  }
  if (format === 'dayMonth') {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

// Get weather icon URL
export const getWeatherIconUrl = (icon, size = '2x') => {
  if (!icon) return '';
  const normalizedSize = typeof size === 'string' ? size.replace(/^@/, '') : `${size}x`;
  const supportedSizes = ['1x', '2x'];
  const finalSize = supportedSizes.includes(normalizedSize) ? normalizedSize : '2x';
  return `https://openweathermap.org/img/wn/${icon}@${finalSize}.png`;
};

// Format population
export const formatPopulation = (num) => {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(0)}K`;
  return num.toString();
};

// Get wind direction
export const getWindDirection = (deg) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
};
