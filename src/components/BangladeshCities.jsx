import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';
import { BANGLADESH_CITIES } from '../constants';

const BangladeshCities = () => {
  const { searchCity, activeCity } = useWeather();

  return (
    <motion.div
      className="bd-cities-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <h3 className="bd-section-title">
        🇧🇩 Bangladesh Cities
      </h3>
      <div className="bd-cities-grid">
        {BANGLADESH_CITIES.map((city, i) => (
          <motion.button
            key={city.name}
            className={`bd-city-btn ${activeCity === city.name ? 'active' : ''}`}
            onClick={() => searchCity(city.name)}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="city-emoji">{city.emoji}</span>
            <span className="city-btn-name">{city.name}</span>
            <span className="city-btn-desc">{city.description}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default BangladeshCities;
