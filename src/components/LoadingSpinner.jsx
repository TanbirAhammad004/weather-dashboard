import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';

const LoadingSpinner = () => {
  const { activeCity } = useWeather();

  return (
    <motion.div
      className="loading-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="loading-panel"
        role="status"
        aria-live="polite"
        aria-busy="true"
        initial={{ opacity: 0, y: 14, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.97 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="loading-visual" aria-hidden>
          <div className="loading-ring-track" />
          <motion.div
            className="loading-orb"
            animate={{
              scale: [1, 1.12, 1],
              opacity: [0.75, 1, 0.75],
            }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          />
        </div>
        <div className="loading-copy">
          <p className="loading-title">Fetching weather</p>
          <p className="loading-subtitle">
            {activeCity ? activeCity : 'Hang tight — almost there'}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LoadingSpinner;
