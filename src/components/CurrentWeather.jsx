import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';
import { getWeatherIconUrl, getWindDirection } from '../utils/api';

const getUVLabel = (uv) => {
  if (uv <= 2) return 'Low';
  if (uv <= 5) return 'Moderate';
  if (uv <= 7) return 'High';
  if (uv <= 10) return 'Very High';
  return 'Extreme';
};

const CurrentWeather = () => {
  const { weatherData } = useWeather();
  const hasData = Boolean(weatherData);
  const condition = weatherData?.weather?.[0] || { description: 'No weather selected', icon: '01d' };
  const windDirection = weatherData?.wind?.deg ? getWindDirection(weatherData.wind.deg) : '---';
  const uvIndex = hasData ? Math.min(11, Math.max(1, Math.round((weatherData.clouds?.all || 0) / 10))) : null;
  const uvRisk = hasData ? getUVLabel(uvIndex).toLowerCase().replace(' ', '-') : 'none';

  return (
    <motion.div
      className="current-weather-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="current-card-top">
        <div>
          <div className="current-card-label-row">
            <p className="card-label">Weather</p>
            <span
              className="current-uv-badge"
              data-uv-risk={uvRisk}
              title={hasData ? 'UV index estimated from cloud cover' : undefined}
            >
              <span className="current-uv-badge__label">UV</span>
              <span className="current-uv-badge__value">{hasData ? uvIndex : '—'}</span>
            </span>
          </div>
          <h2>{hasData ? `${weatherData.name}, ${weatherData.sys.country}` : 'No city selected'}</h2>
          <p className="card-subtitle">
            {hasData ? 'What’s the weather right now.' : 'Search a city to load the current conditions.'}
          </p>
        </div>
        <div className="weather-icon-large">
          <img src={getWeatherIconUrl(condition.icon)} alt={condition.description} />
        </div>
      </div>

      <div className="current-card-body">
        <div className="current-temp-group">
          <span className="current-temp">{hasData ? `${Math.round(weatherData.main.temp)}°C` : '--'}</span>
          <span className="current-conditions">{condition.description}</span>
        </div>
        <div className="weather-stats-row">
          <div className="weather-stat-pill">Pressure <strong>{hasData ? `${weatherData.main.pressure} mb` : '---'}</strong></div>
          <div className="weather-stat-pill">Visibility <strong>{hasData ? `${(weatherData.visibility / 1000).toFixed(1)} km` : '---'}</strong></div>
          <div className="weather-stat-pill">Humidity <strong>{hasData ? `${weatherData.main.humidity}%` : '---'}</strong></div>
          <div className="weather-stat-pill">Wind <strong>{hasData ? windDirection : '---'}</strong></div>
        </div>
      </div>
    </motion.div>
  );
};

export default CurrentWeather;
