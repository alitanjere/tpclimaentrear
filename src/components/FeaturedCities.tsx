import React from 'react';
import { useWeather } from '../contexts/WeatherContext';
import { useTemperature } from '../contexts/TemperatureContext';
import { weatherService } from '../services/weatherService';

export const FeaturedCities: React.FC = () => {
  const { citiesWeather, searchWeather } = useWeather();
  const { convertTemperature, getUnitSymbol } = useTemperature();

  const handleCityClick = async (cityName: string) => {
    await searchWeather(cityName);
  };

  if (citiesWeather.length === 0) return null;

  return (
    <div className="weather-card">
      <h3 className="text-lg font-bold margin-bottom">Ciudades destacadas</h3>
      <div className="cities-grid">
        {citiesWeather.map((city, index) => (
          <div 
            key={index} 
            className="city-item"
            onClick={() => handleCityClick(city.name)}
          >
            <div className="city-info">
              <h4 className="city-name">{city.name}</h4>
              <p className="city-country">{city.country}</p>
            </div>
            <div className="city-weather">
              <img
                src={weatherService.getWeatherIconUrl(city.icon)}
                alt={city.description}
                className="city-icon"
              />
              <p className="city-temp">
                {convertTemperature(city.temp)}{getUnitSymbol()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};