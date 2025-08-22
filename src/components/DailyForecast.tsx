import React from 'react';
import { useWeather } from '../contexts/WeatherContext';
import { useTemperature } from '../contexts/TemperatureContext';
import { weatherService } from '../services/weatherService';

export const DailyForecast: React.FC = () => {
  const { getDailyForecast } = useWeather();
  const { convertTemperature, getUnitSymbol } = useTemperature();
  
  const dailyData = getDailyForecast();

  if (dailyData.length === 0) return null;

  return (
    <div className="weather-card">
      <h3 className="text-lg font-bold margin-bottom">Pronóstico 5 días</h3>
      <div className="daily-forecast">
        {dailyData.map((day, index) => (
          <div key={index} className="daily-item">
            <div className="daily-day">
              <p className="daily-date">{day.dayName}</p>
              <p className="daily-date-small">{day.date}</p>
            </div>
            <img
              src={weatherService.getWeatherIconUrl(day.icon)}
              alt={day.description}
              className="daily-icon"
            />
            <div className="daily-temps">
              <span className="temp-max">
                {convertTemperature(day.temp_max)}{getUnitSymbol()}
              </span>
              <span className="temp-min">
                {convertTemperature(day.temp_min)}{getUnitSymbol()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};