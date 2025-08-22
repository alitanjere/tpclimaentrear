import React from 'react';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Eye, 
  Gauge,
  Sunrise,
  Sunset,
  MapPin,
  Clock
} from 'lucide-react';
import { useWeather } from '../contexts/WeatherContext';
import { useTemperature } from '../contexts/TemperatureContext';
import { weatherService } from '../services/weatherService';

export const WeatherCard: React.FC = () => {
  const { weatherData } = useWeather();
  const { convertTemperature, getUnitSymbol } = useTemperature();

  if (!weatherData) return null;

  const { weather, main, wind, sys, name, country = sys.country } = weatherData;
  const currentWeather = weather[0];
  
  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };
  const getWeatherGradient = () => {
    const condition = currentWeather.main.toLowerCase();
    const isNight = new Date().getHours() >= 20 || new Date().getHours() <= 6;
    
    if (isNight) {
      return 'from-indigo-900 via-purple-900 to-blue-900';
    }
    
    switch (condition) {
      case 'clear':
        return 'from-blue-400 via-blue-500 to-blue-600';
      case 'clouds':
        return 'from-gray-400 via-gray-500 to-gray-600';
      case 'rain':
        return 'from-gray-600 via-blue-700 to-indigo-800';
      case 'snow':
        return 'from-blue-100 via-blue-200 to-blue-300';
      case 'thunderstorm':
        return 'from-gray-800 via-gray-900 to-black';
      default:
        return 'from-blue-400 via-blue-500 to-blue-600';
    }
  };

  return (
    <div className="weather-card">
      <div className={`weather-main ${getWeatherGradient()}`}>
        <div className="flex-between margin-bottom">
          <div className="flex-center">
            <MapPin className="h-5 w-5" />
            <h2 className="text-xl font-bold">{name}, {country}</h2>
          </div>
          <div>
            <div className="flex-center">
              <Clock className="h-4 w-4" />
              <p className="text-sm">{getCurrentTime()}</p>
            </div>
            <p className="text-sm">{getCurrentDate()}</p>
          </div>
        </div>

        <div className="text-center">
          <div className="margin-top">
            <div>
              <img
                src={weatherService.getWeatherIconUrl(currentWeather.icon)}
                alt={currentWeather.description}
                style={{width: '100px', height: '100px'}}
              />
              <p className="weather-description">{currentWeather.description}</p>
            </div>
            <div className="margin-top">
              <p className="temperature-big">
                {convertTemperature(main.temp)}{getUnitSymbol()}
              </p>
              <p className="text-lg">
                Sensación: {convertTemperature(main.feels_like)}{getUnitSymbol()}
              </p>
            </div>
          </div>
        </div>
        
        <div className="margin-top text-center">
          <div className="flex-center">
            <div className="flex-center">
              <Sunrise className="h-5 w-5" />
              <span>{formatTime(sys.sunrise)}</span>
            </div>
            <div className="flex-center">
              <Sunset className="h-5 w-5" />
              <span>{formatTime(sys.sunset)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-card">
          <div className="flex-center">
            <Thermometer className="h-5 w-5" />
            <h3 className="detail-title">Min/Max</h3>
          </div>
          <p className="detail-value">
            {convertTemperature(main.temp_min)}{getUnitSymbol()}
          </p>
          <p className="text-sm">
            {convertTemperature(main.temp_max)}{getUnitSymbol()}
          </p>
        </div>

        <div className="detail-card">
          <div className="flex-center">
            <Droplets className="h-5 w-5" />
            <h3 className="detail-title">Humedad</h3>
          </div>
          <p className="detail-value">{main.humidity}%</p>
        </div>

        <div className="detail-card">
          <div className="flex-center">
            <Wind className="h-5 w-5" />
            <h3 className="detail-title">Viento</h3>
          </div>
          <p className="detail-value">{wind.speed}</p>
          <p className="text-sm">km/h</p>
        </div>

        <div className="detail-card">
          <div className="flex-center">
            <Eye className="h-5 w-5" />
            <h3 className="detail-title">Visibilidad</h3>
          </div>
          <p className="detail-value">{(weatherData.visibility / 1000).toFixed(1)}</p>
          <p className="text-sm">km</p>
        </div>

        <div className="detail-card">
          <div className="flex-center">
            <Gauge className="h-5 w-5" />
            <h3 className="detail-title">Presión</h3>
          </div>
          <p className="detail-value">{main.pressure}</p>
          <p className="text-sm">hPa</p>
        </div>
      </div>
    </div>
  );
};