import React from 'react';
import { useWeather } from '../contexts/WeatherContext';
import { useTemperature } from '../contexts/TemperatureContext';
import { weatherService } from '../services/weatherService';

export const HourlyForecast: React.FC = () => {
  const { getHourlyForecast } = useWeather();
  const { convertTemperature, getUnitSymbol } = useTemperature();
  
  const hourlyData = getHourlyForecast();

  if (hourlyData.length === 0) return null;

  return (
    <div className="weather-card">
      <h3 className="text-lg font-bold margin-bottom">Próximas 24 horas</h3>
      <div className="hourly-forecast">
        {hourlyData.map((hour, index) => (
          <div key={index} className="hourly-item">
            <p className="hourly-time">{hour.time}</p>
            <img
              src={weatherService.getWeatherIconUrl(hour.icon)}
              alt={hour.description}
              className="hourly-icon"
            />
            <p className="hourly-temp">
              {convertTemperature(hour.temp)}{getUnitSymbol()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};