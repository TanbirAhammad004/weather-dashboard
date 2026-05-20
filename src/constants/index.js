// API Configuration
export const OPENWEATHER_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'YOUR_OPENWEATHER_API_KEY';
export const UNSPLASH_API_KEY = import.meta.env.VITE_UNSPLASH_API_KEY || 'YOUR_UNSPLASH_API_KEY';

export const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';
export const OPENWEATHER_GEO_URL = 'https://api.openweathermap.org/geo/1.0';
export const REST_COUNTRIES_BASE_URL = 'https://restcountries.com/v3.1';
export const UNSPLASH_BASE_URL = 'https://api.unsplash.com';

// Bangladesh Featured Cities
export const BANGLADESH_CITIES = [
  {
    name: 'Dhaka',
    description: 'Capital & Megacity',
    lat: 23.8103,
    lon: 90.4125,
    emoji: '🏙️',
  },
  {
    name: 'Chittagong',
    description: 'Port City',
    lat: 22.3569,
    lon: 91.7832,
    emoji: '⚓',
  },
  {
    name: 'Sylhet',
    description: 'Tea Garden City',
    lat: 24.8949,
    lon: 91.8687,
    emoji: '🍵',
  },
  {
    name: 'Rajshahi',
    description: 'Silk City',
    lat: 24.3636,
    lon: 88.6241,
    emoji: '🌾',
  },
  {
    name: 'Khulna',
    description: 'Gateway to Sundarbans',
    lat: 22.8456,
    lon: 89.5403,
    emoji: '🌿',
  },
  {
    name: 'Barisal',
    description: 'City of Rivers',
    lat: 22.7010,
    lon: 90.3535,
    emoji: '🌊',
  },
  {
    name: "Cox's Bazar",
    description: "World's Longest Beach",
    lat: 21.4272,
    lon: 92.0058,
    emoji: '🏖️',
  },
  {
    name: 'Mymensingh',
    description: 'Cultural Hub',
    lat: 24.7471,
    lon: 90.4203,
    emoji: '🎭',
  },
];

// Weather condition backgrounds
export const WEATHER_GRADIENTS = {
  Clear: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
  Clouds: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
  Rain: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  Drizzle: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
  Thunderstorm: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',
  Snow: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
  Mist: 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)',
  Haze: 'linear-gradient(135deg, #f8b500 0%, #fceabb 100%)',
  default: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
};

export const WEATHER_BG_CLASSES = {
  Clear: 'weather-clear',
  Clouds: 'weather-clouds',
  Rain: 'weather-rain',
  Drizzle: 'weather-drizzle',
  Thunderstorm: 'weather-thunderstorm',
  Snow: 'weather-snow',
  Mist: 'weather-mist',
  Haze: 'weather-haze',
};
