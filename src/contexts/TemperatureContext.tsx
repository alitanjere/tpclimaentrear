import React, { createContext, useContext, useState } from 'react';
import { TemperatureUnit, TemperatureContextType } from '../types/weather';

const TemperatureContext = createContext<TemperatureContextType | undefined>(undefined);

export const useTemperature = () => {
  const context = useContext(TemperatureContext);
  if (context === undefined) {
    throw new Error('useTemperature must be used within a TemperatureProvider');
  }
  return context;
};

interface TemperatureProviderProps {
  children: React.ReactNode;
}

export const TemperatureProvider: React.FC<TemperatureProviderProps> = ({ children }) => {
  const [unit, setUnit] = useState<TemperatureUnit>(() => {
    const savedUnit = localStorage.getItem('temperatureUnit');
    return (savedUnit as TemperatureUnit) || 'celsius';
  });

  const toggleUnit = () => {
    const newUnit = unit === 'celsius' ? 'fahrenheit' : 'celsius';
    setUnit(newUnit);
    localStorage.setItem('temperatureUnit', newUnit);
  };

  const convertTemperature = (temp: number): number => {
    if (unit === 'fahrenheit') {
      return Math.round((temp * 9/5) + 32);
    }
    return Math.round(temp);
  };

  const getUnitSymbol = (): string => {
    return unit === 'celsius' ? '°C' : '°F';
  };

  const value: TemperatureContextType = {
    unit,
    toggleUnit,
    convertTemperature,
    getUnitSymbol,
  };

  return (
    <TemperatureContext.Provider value={value}>
      {children}
    </TemperatureContext.Provider>
  );
};