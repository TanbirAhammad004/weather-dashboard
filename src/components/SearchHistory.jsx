import { motion, AnimatePresence } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';

const SearchHistory = () => {
  const { searchHistory, searchCity, clearHistory } = useWeather();

  if (!searchHistory.length) return null;

  return (
    <motion.div
      className="history-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      <div className="history-header">
        <h3 className="history-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
          </svg>
          Recent Searches
        </h3>
        <button className="clear-history-btn" onClick={clearHistory}>
          Clear
        </button>
      </div>
      <div className="history-tags">
        <AnimatePresence>
          {searchHistory.map((city, i) => (
            <motion.button
              key={city}
              className="history-tag"
              onClick={() => searchCity(city)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {city}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default SearchHistory;
