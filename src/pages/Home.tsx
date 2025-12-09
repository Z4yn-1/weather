import React, { useState, useEffect, useRef } from 'react';
import Button from '../components/common/Button';
import SuggestionBox from '../components/common/SuggestionBox';
import Logo from '../components/common/Logo';
import weatherService from '../services/weatherService';
import { WeatherData } from '../types/weather';
import { useMousePosition } from '../hooks/useMousePosition';
import { getCitySuggestions, CitySuggestion } from '../utils/citySuggestions';
import './Home.css';


const Home: React.FC = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [suggestions, setSuggestions] = useState<CitySuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const mousePosition = useMousePosition();
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionTimeoutRef = useRef<NodeJS.Timeout>();

  const handleSearch = async () => {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const data = await weatherService.getCurrentWeather(city);
      setWeatherData(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch weather data. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Handle input change with suggestions
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCity(value);
    setError('');
    
    // Clear previous timeout
    if (suggestionTimeoutRef.current) {
      clearTimeout(suggestionTimeoutRef.current);
    }
    
    if (value.trim()) {
      // Debounce suggestions
      suggestionTimeoutRef.current = setTimeout(() => {
        const newSuggestions = getCitySuggestions(value, 8);
        setSuggestions(newSuggestions);
        setShowSuggestions(true);
        setSelectedIndex(-1);
      }, 300);
    } else {
      setShowSuggestions(false);
      setSuggestions([]);
    }
  };

  // Handle suggestion selection
  const handleSuggestionSelect = (suggestion: CitySuggestion) => {
    setCity(suggestion.name);
    setShowSuggestions(false);
    setSuggestions([]);
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };

  // Handle suggestion box close
  const handleSuggestionClose = () => {
    setShowSuggestions(false);
    setSuggestions([]);
    setSelectedIndex(-1);
  };

  // Handle keyboard navigation
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (showSuggestions && selectedIndex >= 0 && suggestions[selectedIndex]) {
        handleSuggestionSelect(suggestions[selectedIndex]);
      } else {
        handleSearch();
      }
    } else if (e.key === 'Escape') {
      handleSuggestionClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (showSuggestions) {
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (showSuggestions) {
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
      }
    }
  };

  // Handle logo click
  const handleLogoClick = () => {
    setCity('');
    setWeatherData(null);
    setError('');
    setShowSuggestions(false);
    setSuggestions([]);
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (suggestionTimeoutRef.current) {
        clearTimeout(suggestionTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="home">
      {/* Logo */}
      <div onClick={handleLogoClick}>
        <Logo />
      </div>
      
      {/* Enhanced mouse pointer system */}
      <div 
        className="mouse-pointer"
        style={{
          transform: `translate(${mousePosition.x - 2}px, ${mousePosition.y - 2}px)`,
        }}
      />
      <div 
        className="mouse-follower"
        style={{
          transform: `translate(${mousePosition.x - 15}px, ${mousePosition.y - 15}px)`,
        }}
      />
      <div 
        className="mouse-trail"
        style={{
          transform: `translate(${mousePosition.x - 8}px, ${mousePosition.y - 8}px)`,
        }}
      />
      <div 
        className="mouse-glow"
        style={{
          transform: `translate(${mousePosition.x - 25}px, ${mousePosition.y - 25}px)`,
        }}
      />
      <div className="container">
        <div className="header">
          <h1>Weather App</h1>
          <p>Get real-time weather information for any location</p>
        </div>

        <div className="search-section">
          <div className="search-form">
            <input
              ref={inputRef}
              type="text"
              placeholder="Enter city name..."
              value={city}
              onChange={handleInputChange}
              onKeyDown={handleKeyPress}
              onFocus={() => {
                if (suggestions.length > 0) {
                  setShowSuggestions(true);
                }
              }}
              className="search-input"
            />
            <Button 
              onClick={handleSearch} 
              disabled={loading}
              className="search-button"
            >
              {loading ? 'Searching...' : 'Search'}
            </Button>
          </div>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {weatherData && (
          <div className="weather-section">
            <div className="weather-card">
              <div className="weather-header">
                <h2>{weatherData.name}</h2>
                <div className="weather-icon">
                  <img 
                    src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} 
                    alt={weatherData.weather[0].description}
                  />
                </div>
              </div>
              
              <div className="weather-main">
                <div className="temperature">
                  {Math.round(weatherData.main.temp)}°C
                </div>
                <div className="weather-description">
                  {weatherData.weather[0].description}
                </div>
              </div>

              <div className="weather-details">
                <div className="detail-item">
                  <span className="label">Feels like:</span>
                  <span className="value">{Math.round(weatherData.main.feels_like)}°C</span>
                </div>
                <div className="detail-item">
                  <span className="label">Humidity:</span>
                  <span className="value">{weatherData.main.humidity}%</span>
                </div>
                <div className="detail-item">
                  <span className="label">Pressure:</span>
                  <span className="value">{weatherData.main.pressure.toLocaleString()} hPa</span>
                </div>
                <div className="detail-item">
                  <span className="label">Wind Speed:</span>
                  <span className="value">{weatherData.wind.speed.toFixed(1)} m/s</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Suggestion Box */}
        <SuggestionBox
          suggestions={suggestions}
          isVisible={showSuggestions}
          onSelect={handleSuggestionSelect}
          onClose={handleSuggestionClose}
          selectedIndex={selectedIndex}
        />
      </div>
    </div>
  );
};

export default Home;
