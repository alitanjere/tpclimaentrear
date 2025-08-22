import React from 'react';
import { Sun, Moon, Thermometer } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useTemperature } from '../contexts/TemperatureContext';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { unit, toggleUnit } = useTemperature();

  return (
    <header className="header-container">
      <div className="flex-between">
        <div className="flex-center">
          <Sun className="h-6 w-6" />
          <h1 className="text-2xl font-bold">
          Weather App
        </h1>
        </div>

        <div className="flex-center">
          <button onClick={toggleUnit} className="simple-button">
            <Thermometer className="h-5 w-5" />
            {unit === 'celsius' ? '°C' : '°F'}
          </button>

          <button onClick={toggleTheme} className="theme-button">
            {theme === 'light' ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};