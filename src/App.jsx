import { AnimatePresence } from 'framer-motion';
import { WeatherProvider, useWeather } from './context/WeatherContext';
import Header from './components/Header';
import CountrySidebar from './components/CountrySidebar';
import CurrentWeather from './components/CurrentWeather';
import AirQualityCard from './components/AirQualityCard';
import TemperatureTimeline from './components/TemperatureTimeline';
import TomorrowCard from './components/TomorrowCard';
import WeatherPrediction from './components/WeatherPrediction';
import ForecastCards from './components/ForecastCards';
import ErrorMessage from './components/ErrorMessage';
import LoadingSpinner from './components/LoadingSpinner';
import './App.css';

const Dashboard = () => {
  const { weatherData, loading } = useWeather();

  return (
    <div className="app-root">
      <div className="page-grid">
        <aside className="sidebar-panel">
          <CountrySidebar />
        </aside>

        <div className="app-content">
          <Header />
          <main className="main-content">
            <ErrorMessage />
            <AnimatePresence>{loading && <LoadingSpinner />}</AnimatePresence>
            <div className="dashboard-shell">
              <div className="dashboard-grid-top">
                <section className="workspace-panel">
                  <div className="top-cards">
                    <CurrentWeather />
                    <AirQualityCard />
                  </div>
                  <div className="data-panel">
                    <TemperatureTimeline />
                    <TomorrowCard />
                  </div>
                </section>
                <aside className="right-panel">
                  <WeatherPrediction />
                </aside>
              </div>
              <ForecastCards />
            </div>
          </main>
          <footer className="app-footer">
            <p>
              Powered by OpenWeatherMap · REST Countries ·{' '}
              <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <WeatherProvider>
      <Dashboard />
    </WeatherProvider>
  );
}

export default App;
