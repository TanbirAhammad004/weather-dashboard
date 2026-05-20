import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';
import { fetchCitySuggestions, formatCitySuggestion, cityToSearchQuery } from '../utils/api';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSugg, setShowSugg] = useState(false);
  const [suggLoading, setSuggLoading] = useState(false);
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const { searchCity, loading, activeCity } = useWeather();

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setShowSugg(false);
      setSuggLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setSuggLoading(true);
      try {
        const results = await fetchCitySuggestions(trimmed, controller.signal);
        setSuggestions(results);
        setShowSugg(true);
      } catch (err) {
        if (err?.code !== 'ERR_CANCELED') {
          setSuggestions([]);
          setShowSugg(false);
        }
      } finally {
        if (!controller.signal.aborted) {
          setSuggLoading(false);
        }
      }
    }, 300);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowSugg(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      searchCity(query.trim());
      setShowSugg(false);
    }
  };

  const handleSelect = (city) => {
    const label = formatCitySuggestion(city);
    setQuery(label);
    setShowSugg(false);
    searchCity(cityToSearchQuery(city));
  };

  const showDropdown = showSugg && (suggLoading || suggestions.length > 0);

  return (
    <div className="search-container" ref={containerRef}>
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-field">
          <div className={`search-input-wrapper${loading ? ' is-searching' : ''}`}>
            <span className="search-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </span>
            <input
              ref={inputRef}
              type="text"
              className="search-input"
              placeholder="Search any city worldwide..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => query.trim().length >= 2 && setShowSugg(true)}
              autoComplete="off"
              role="combobox"
              aria-expanded={showDropdown}
              aria-autocomplete="list"
            />
            {query && (
              <button
                type="button"
                className="clear-btn"
                onClick={() => {
                  setQuery('');
                  setSuggestions([]);
                  setShowSugg(false);
                  inputRef.current?.focus();
                }}
              >
                ✕
              </button>
            )}
            <button
              type="submit"
              className="search-btn"
              disabled={loading || !query.trim()}
            >
              {loading ? (
                <span className="spinner" />
              ) : (
                'Search'
              )}
            </button>
          </div>

          <AnimatePresence>
            {showDropdown && (
              <motion.ul
                className="suggestions-list"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                role="listbox"
              >
                {suggLoading && (
                  <li className="suggestion-item suggestion-status">Searching cities...</li>
                )}
                {!suggLoading && suggestions.length === 0 && (
                  <li className="suggestion-item suggestion-status">No cities found</li>
                )}
                {!suggLoading &&
                  suggestions.map((city) => (
                    <motion.li
                      key={`${city.name}-${city.lat}-${city.lon}`}
                      className="suggestion-item"
                      role="option"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleSelect(city)}
                      whileHover={{ x: 4 }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {formatCitySuggestion(city)}
                    </motion.li>
                  ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        <p className="visually-hidden" aria-live="polite">
          {loading
            ? activeCity
              ? `Searching weather for ${activeCity}. Please wait.`
              : 'Searching. Please wait.'
            : ''}
        </p>
      </form>
    </div>
  );
};

export default SearchBar;
