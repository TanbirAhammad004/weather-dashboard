import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';
import { formatDate, getWeatherIconUrl } from '../utils/api';

const ForecastHeroCard = ({ item, index }) => {
  const { dt, main, weather, wind, clouds } = item;
  const condition = weather[0];

  return (
    <motion.article
      className="forecast-hero-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div className="forecast-hero-card-accent" aria-hidden />
      <div className="forecast-hero-card-body">
        <div className="forecast-hero-card-top">
          <span className="forecast-hero-badge">{index === 0 ? 'Today' : formatDate(dt, 'day')}</span>
          <span className="forecast-hero-date">{formatDate(dt, 'dayMonth')}</span>
        </div>

        <div className="forecast-hero-icon-wrap">
          <img src={getWeatherIconUrl(condition.icon, '2x')} alt="" />
        </div>

        <p className="forecast-hero-condition">{condition.main}</p>
        <p className="forecast-hero-desc">{condition.description}</p>

        <div className="forecast-hero-temps">
          <div className="forecast-hero-temp-block high">
            <span className="forecast-hero-temp-label">High</span>
            <span className="forecast-hero-temp-num">{Math.round(main.temp_max)}°</span>
          </div>
          <div className="forecast-hero-temp-block low">
            <span className="forecast-hero-temp-label">Low</span>
            <span className="forecast-hero-temp-num">{Math.round(main.temp_min)}°</span>
          </div>
        </div>

        <ul className="forecast-hero-meta" aria-label="Day details">
          <li>
            <span className="forecast-hero-meta-k">Humidity</span>
            <span className="forecast-hero-meta-v">{main.humidity}%</span>
          </li>
          <li>
            <span className="forecast-hero-meta-k">Wind</span>
            <span className="forecast-hero-meta-v">{Math.round(wind?.speed || 0)} m/s</span>
          </li>
          <li>
            <span className="forecast-hero-meta-k">Cloud</span>
            <span className="forecast-hero-meta-v">{clouds?.all ?? 0}%</span>
          </li>
        </ul>
      </div>
    </motion.article>
  );
};

const ForecastCards = () => {
  const { forecast } = useWeather();
  if (!forecast.length) return null;

  return (
    <section className="forecast-hero" aria-label="5-Day Forecast">
      <div className="forecast-hero-head">
        <div className="forecast-hero-titles">
          <h2 className="forecast-hero-title">5-Day Forecast</h2>
          <p className="forecast-hero-sub">Extended outlook for your location</p>
        </div>
        <div className="forecast-hero-deco" aria-hidden />
      </div>

      <div className="forecast-hero-grid">
        {forecast.map((item, i) => (
          <ForecastHeroCard key={item.dt} item={item} index={i} />
        ))}
      </div>
    </section>
  );
};

export default ForecastCards;
