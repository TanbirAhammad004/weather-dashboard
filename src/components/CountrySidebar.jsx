import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';
import { formatPopulation } from '../utils/api';
import SearchHistory from './SearchHistory';

const InfoRow = ({ label, value }) => (
  <div className="info-row">
    <span className="info-label">{label}</span>
    <span className="info-value">{value}</span>
  </div>
);

const CountrySidebar = () => {
  const { countryInfo, weatherData } = useWeather();

  const placeholderFlag = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="64" height="48" viewBox="0 0 64 48"%3E%3Crect width="64" height="48" fill="%23e2e8f0"/%3E%3Ctext x="32" y="30" text-anchor="middle" font-size="12" fill="%23626c7f" font-family="Arial,sans-serif"%3EN%2FA%3C/text%3E%3C/svg%3E';

  const currencies = countryInfo?.currencies
    ? Object.values(countryInfo.currencies)
        .map((c) => `${c.name} (${c.symbol || ''})`)
        .join(', ')
    : 'N/A';

  const languages = countryInfo?.languages
    ? Object.values(countryInfo.languages).join(', ')
    : 'N/A';

  return (
    <motion.div
      className="country-sidebar"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="sidebar-header">
        <motion.img
          src={countryInfo?.flags?.svg || countryInfo?.flags?.png || placeholderFlag}
          alt={`Flag of ${countryInfo?.name?.common || weatherData?.name || 'Location'}`}
          className="country-flag"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
        />
        <div>
          <h3 className="country-name">{countryInfo?.name?.common || weatherData?.name || 'SkyCast'}</h3>
          <p className="country-region">
            {countryInfo?.region ? `${countryInfo.region} · ${countryInfo.subregion}` : 'Search a city to view details'}
          </p>
        </div>
      </div>

      <div className="sidebar-divider" />

      <div className="country-info-list">
        <InfoRow
          label="Capital"
          value={countryInfo?.capital?.join(', ') || '---'}
        />
        <InfoRow
          label="Population"
          value={countryInfo ? formatPopulation(countryInfo.population) : '---'}
        />
        <InfoRow label="Currency" value={countryInfo ? currencies : '---'} />
        <InfoRow label="Languages" value={countryInfo ? languages : '---'} />
        <InfoRow
          label="Timezone"
          value={countryInfo?.timezones?.[0] || '---'}
        />
      </div>

      <div className="sidebar-divider" />

      <div className="local-time-box">
        <span className="local-time-label">Local Weather</span>
        <div className="sun-times">
          <div className="sun-item">
            <span>
              {weatherData ? new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
              }) : '--:--'}
            </span>
            <span className="sun-label">Sunrise</span>
          </div>
          <div className="sun-item">
            <span>
              {weatherData ? new Date(weatherData.sys.sunset * 1000).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
              }) : '--:--'}
            </span>
            <span className="sun-label">Sunset</span>
          </div>
        </div>
      </div>

      <div className="sidebar-divider" />
      <SearchHistory />
    </motion.div>
  );
};

export default CountrySidebar;
