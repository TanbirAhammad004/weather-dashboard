import { useWeather } from '../context/WeatherContext';
import { getWeatherIconUrl } from '../utils/api';

const labels = ['Morning', 'Afternoon', 'Evening', 'Night'];

const TemperatureTimeline = () => {
  const { hourlyForecast } = useWeather();

  const points = hourlyForecast.slice(0, 4).map((item, index) => {
    const label = labels[index] || new Date(item.dt * 1000).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
    return {
      label,
      temp: Math.round(item.main.temp),
      icon: getWeatherIconUrl(item.weather[0].icon),
      desc: item.weather[0].main,
    };
  });

  if (!points.length) {
    return (
      <div className="timeline-card">
        <div className="timeline-header">
          <h3>Temperature timeline</h3>
        </div>
        <div className="timeline-placeholder">No hourly temperature data available.</div>
      </div>
    );
  }

  return (
    <div className="timeline-card">
      <div className="timeline-header">
        <h3>How&apos;s the temperature today?</h3>
      </div>
      <div className="timeline-graph">
        {points.map((point, index) => (
          <div key={point.label} className="timeline-point">
            <span className="timeline-temp">{point.temp}°</span>
            <img src={point.icon} alt={point.desc} className="timeline-icon" />
            <span className="timeline-label">{point.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemperatureTimeline;
