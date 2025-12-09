import { WeatherData, WeatherError } from '../types/weather';
import { API_BASE_URL, API_KEY, WEATHER_UNITS } from '../utils/constants';

class WeatherService {
  private baseUrl: string;
  private apiKey: string;

  constructor() {
    this.baseUrl = API_BASE_URL;
    this.apiKey = API_KEY;
  }

  async getCurrentWeather(city: string, units: string = WEATHER_UNITS.CELSIUS): Promise<WeatherData> {
    const url = `${this.baseUrl}/weather?q=${city}&appid=${this.apiKey}&units=${units}`;
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch weather data');
      }
      
      return data;
    } catch (error) {
      throw new Error(`Weather service error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async getWeatherByCoordinates(lat: number, lon: number, units: string = WEATHER_UNITS.CELSIUS): Promise<WeatherData> {
    const url = `${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=${units}`;
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch weather data');
      }
      
      return data;
    } catch (error) {
      throw new Error(`Weather service error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export default new WeatherService();
