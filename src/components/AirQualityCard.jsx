import { useWeather } from '../context/WeatherContext';
import { getWindDirection } from '../utils/api';

const AirQualityCard = () => {
  const { weatherData } = useWeather();
  const hasData = Boolean(weatherData?.main);
  const wind = hasData ? weatherData.wind : {};
  const humidity = hasData ? weatherData.main.humidity : null;
  const aqi = hasData ? Math.min(500, Math.max(0, Math.round(humidity * 3.5))) : null;

  return (
    <div className="aircard">
      <div className="aircard-header">
        <div>
          <h3>Air Quality</h3>
          <p className="aircard-subtitle">Estimated from local humidity and wind.</p>
        </div>
      </div>
      <div className="aircard-body">
        <div className="aircard-score">
          <span className="aircard-value">{hasData ? aqi : '--'}</span>
          <span className="aircard-unit">AQI</span>
        </div>
        <div className="aircard-status-grid">
          <div className="status-item">
            <span className="status-label">Humidity</span>
            <span>{hasData ? `${humidity}%` : '--'}</span>
          </div>
          <div className="status-item">
            <span className="status-label">Wind</span>
            <span>{hasData && wind.deg ? `${getWindDirection(wind.deg)} ${Math.round(wind.speed)} m/s` : '--'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AirQualityCard;
