import { motion, AnimatePresence } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';

const ErrorMessage = () => {
  const { error, setError } = useWeather();

  return (
    <AnimatePresence>
      {error && (
        <motion.div
          className="error-banner"
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <span className="error-icon">⚠️</span>
          <span className="error-text">{error}</span>
          <button className="error-close" onClick={() => setError(null)}>✕</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ErrorMessage;
