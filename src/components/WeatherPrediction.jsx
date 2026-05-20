import { useWeather } from '../context/WeatherContext';

const formatTime = (date) =>
  date?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) ?? '--:--';

const getDaylightProgress = (sunrise, sunset) => {
  if (!sunrise || !sunset) return null;
  const now = Date.now();
  const start = sunrise.getTime();
  const end = sunset.getTime();
  if (now < start) return 0;
  if (now > end) return 1;
  return (now - start) / (end - start);
};

const getDaylightDuration = (sunrise, sunset) => {
  if (!sunrise || !sunset) return null;
  const totalMins = Math.round((sunset.getTime() - sunrise.getTime()) / 60000);
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  return `${hours}h ${mins}m`;
};

const getSunPhase = (progress) => {
  if (progress === null) return null;
  if (progress <= 0) return 'Before sunrise';
  if (progress >= 1) return 'After sunset';
  if (progress < 0.15 || progress > 0.85) return 'Golden hour';
  return 'Daytime';
};

/** Point on quadratic Bézier for sun-arc (P0, P1, P2) at t ∈ [0, 1] */
const arcPoint = (t, p0, p1, p2) => {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
};

const ARC = {
  p0: { x: 28, y: 62 },
  p1: { x: 100, y: 10 },
  p2: { x: 172, y: 62 },
};

const SunriseIcon = () => (
  <svg className="sunrise-icon" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M12 3v4M5.5 8.5l2.8 2.8M18.5 8.5l-2.8 2.8M4 14h16"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M6 18h12a6 6 0 0 0-12 0z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
  </svg>
);

const SunsetIcon = () => (
  <svg className="sunrise-icon" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M12 21v-4M5.5 15.5l2.8-2.8M18.5 15.5l-2.8 2.8M4 10h16"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M6 6h12a6 6 0 0 1-12 0z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
  </svg>
);

const WeatherPrediction = () => {
  const { weatherData } = useWeather();
  const hasData = Boolean(weatherData);
  const condition = weatherData?.weather?.[0]?.main || 'Clear';
  const description = weatherData?.weather?.[0]?.description || 'No data';
  const sunrise = hasData ? new Date(weatherData.sys.sunrise * 1000) : null;
  const sunset = hasData ? new Date(weatherData.sys.sunset * 1000) : null;
  const daylightProgress = hasData ? getDaylightProgress(sunrise, sunset) : null;
  const daylightDuration = hasData ? getDaylightDuration(sunrise, sunset) : null;
  const sunPhase = getSunPhase(daylightProgress);
  const sunPos =
    daylightProgress !== null ? arcPoint(daylightProgress, ARC.p0, ARC.p1, ARC.p2) : null;

  return (
    <div className="prediction-panel">
      <div className="today-card">
        <div className="today-header">
          <div>
            <div className="today-label">Today</div>
            <div className="today-city">{hasData ? `${weatherData.name}, ${weatherData.sys.country}` : 'Search a city'}</div>
          </div>
          <div className="today-condition">{condition}</div>
        </div>

        <div className="today-temp-group">
          <div className="today-temp">{hasData ? Math.round(weatherData.main.temp) : '--'}°</div>
          <div className="today-meta">
            <span>Feels like {hasData ? Math.round(weatherData.main.feels_like) : '--'}°</span>
            <span>{hasData ? `${weatherData.main.humidity}% humidity` : '--- humidity'}</span>
          </div>
        </div>

        <p className="today-description">{hasData ? description : 'Start by searching a city to view local weather prediction.'}</p>
      </div>

      <div className="sunrise-card">
        <div className="sunrise-card-header">
          <h3 className="sunrise-card-title">Sun &amp; Daylight</h3>
          {daylightDuration && (
            <span className="sunrise-duration-badge">{daylightDuration}</span>
          )}
        </div>

        <div className="sunrise-visual" aria-hidden={!hasData}>
          <svg className="sunrise-arc-svg" viewBox="0 0 200 72" role="presentation">
            <defs>
              <linearGradient id="sunArcStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="45%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
              <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="55%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
              </radialGradient>
            </defs>
            <line className="sunrise-horizon" x1="12" y1="62" x2="188" y2="62" />
            <path
              className="sunrise-arc-path"
              d="M 28 62 Q 100 10 172 62"
              fill="none"
              stroke="url(#sunArcStroke)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle className="sunrise-endpoint sunrise-endpoint--rise" cx="28" cy="62" r="4" />
            <circle className="sunrise-endpoint sunrise-endpoint--set" cx="172" cy="62" r="4" />
            {sunPos && (
              <g className="sunrise-now" transform={`translate(${sunPos.x}, ${sunPos.y})`}>
                <circle className="sunrise-now-glow" r="14" fill="url(#sunGlow)" />
                <circle className="sunrise-now-core" r="6" />
              </g>
            )}
          </svg>
          {sunPhase && <p className="sunrise-phase">{sunPhase}</p>}
        </div>

        <div className="sunrise-times">
          <div className="sunrise-time-block">
            <span className="sunrise-time-icon sunrise-time-icon--rise" aria-hidden>
              <SunriseIcon />
            </span>
            <div className="sunrise-time-copy">
              <span className="sunrise-time-label">Sunrise</span>
              <span className="sunrise-time-value">{formatTime(sunrise)}</span>
            </div>
          </div>
          <div className="sunrise-time-block">
            <span className="sunrise-time-icon sunrise-time-icon--set" aria-hidden>
              <SunsetIcon />
            </span>
            <div className="sunrise-time-copy">
              <span className="sunrise-time-label">Sunset</span>
              <span className="sunrise-time-value">{formatTime(sunset)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherPrediction;
