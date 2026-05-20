import { useWeather } from '../context/WeatherContext';
import { getWeatherIconUrl } from '../utils/api';

const TomorrowCard = () => {
  const { forecast } = useWeather();
  const tomorrow = forecast[1] || forecast[0];
  const condition = tomorrow?.weather?.[0];

  if (!tomorrow) {
    return (
      <div className="tomorrow-card">
        <div className="tomorrow-top">
          <div>
            <p className="tomorrow-subtitle">Tomorrow</p>
            <h3>No forecast</h3>
          </div>
        </div>
        <div className="tomorrow-temp">--°C</div>
        <p className="tomorrow-description">Search a city to see tomorrow’s forecast.</p>
      </div>
    );
  }

  return (
    <div className="tomorrow-card">
      <div className="tomorrow-top">
        <div>
          <p className="tomorrow-subtitle">Tomorrow</p>
          <h3>{new Date(tomorrow.dt * 1000).toLocaleDateString('en-US', { weekday: 'long' })}</h3>
        </div>
        <img src={getWeatherIconUrl(condition?.icon)} alt={condition?.description || 'Weather'} />
      </div>
      <div className="tomorrow-temp">{Math.round(tomorrow.main.temp)}°C</div>
      <p className="tomorrow-description">{condition?.description || 'Clear skies'}</p>
    </div>
  );
};

export default TomorrowCard;
