import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';
import { getWeatherIconUrl } from '../utils/api';

const HourlyForecast = () => {
  const { hourlyForecast } = useWeather();

  if (!hourlyForecast.length) return null;

  return (
    <motion.section
      className="hourly-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15 }}
    >
      <div className="section-title">Hourly Forecast</div>
      <div className="hourly-grid">
        {hourlyForecast.map((item) => {
          const timeLabel = new Date(item.dt * 1000).toLocaleTimeString('en-US', {
            hour: 'numeric', minute: '2-digit', hour12: true,
          });
          const weather = item.weather[0];
          return (
            <div key={item.dt} className="hourly-card">
              <span className="hourly-time">{timeLabel}</span>
              <img
                src={getWeatherIconUrl(weather.icon)}
                alt={weather.description}
                className="hourly-icon"
              />
              <span className="hourly-temp">{Math.round(item.main.temp)}°</span>
              <span className="hourly-desc">{weather.main}</span>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default HourlyForecast;
