// API Configuration
export const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';
export const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || '';

// Weather Constants
export const WEATHER_UNITS = {
  CELSIUS: 'metric',
  FAHRENHEIT: 'imperial',
  KELVIN: 'standard',
} as const;

export const WEATHER_CONDITIONS = {
  CLEAR: 'clear',
  CLOUDS: 'clouds',
  RAIN: 'rain',
  SNOW: 'snow',
  THUNDERSTORM: 'thunderstorm',
  DRIZZLE: 'drizzle',
  MIST: 'mist',
  FOG: 'fog',
  HAZE: 'haze',
  DUST: 'dust',
  SAND: 'sand',
  ASH: 'ash',
  SQUALL: 'squall',
  TORNADO: 'tornado',
} as const;

// Default Values
export const DEFAULT_CITY = 'London';
export const DEFAULT_UNIT = WEATHER_UNITS.CELSIUS;
