import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { WeatherData, ForecastData, CityWeather, WeatherContextType, HourlyForecast, DailyForecast } from '../types/weather';
import { weatherService } from '../services/weatherService';

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export const useWeather = () => {
  const context = useContext(WeatherContext);
  if (context === undefined) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }
  return context;
};

interface WeatherProviderProps {
  children: React.ReactNode;
}

export const WeatherProvider: React.FC<WeatherProviderProps> = ({ children }) => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(() => {
    const savedData = localStorage.getItem('lastWeatherData');
    return savedData ? JSON.parse(savedData) : null;
  });
  
  const [forecastData, setForecastData] = useState<ForecastData | null>(() => {
    const savedForecast = localStorage.getItem('lastForecastData');
    return savedForecast ? JSON.parse(savedForecast) : null;
  });
  
  const [citiesWeather, setCitiesWeather] = useState<CityWeather[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDefaultLocation = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Cargar Madrid como ubicación por defecto
      const weatherData = await weatherService.getWeatherByCity('Madrid,ES');
      const forecastData = await weatherService.getForecastByCity('Madrid,ES');
      
      setWeatherData(weatherData);
      setForecastData(forecastData);
      localStorage.setItem('lastWeatherData', JSON.stringify(weatherData));
      localStorage.setItem('lastForecastData', JSON.stringify(forecastData));
    } catch (err) {
      setError('Error al cargar ubicación por defecto');
      console.error('Error loading default location:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const searchWeather = useCallback(async (city: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const weatherData = await weatherService.getWeatherByCity(city);
      const forecastData = await weatherService.getForecastByCity(city);
      
      setWeatherData(weatherData);
      setForecastData(forecastData);
      localStorage.setItem('lastWeatherData', JSON.stringify(weatherData));
      localStorage.setItem('lastForecastData', JSON.stringify(forecastData));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
      console.error('Error fetching weather:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getCurrentLocationWeather = useCallback(async () => {
    if (!navigator.geolocation) {
      setError('Geolocalización no soportada');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      const { latitude, longitude } = position.coords;
      const weatherData = await weatherService.getWeatherByCoords(latitude, longitude);
      const forecastData = await weatherService.getForecastByCoords(latitude, longitude);
      
      setWeatherData(weatherData);
      setForecastData(forecastData);
      localStorage.setItem('lastWeatherData', JSON.stringify(weatherData));
      localStorage.setItem('lastForecastData', JSON.stringify(forecastData));
    } catch (err) {
      setError('Error al obtener ubicación');
      console.error('Error getting location weather:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getHourlyForecast = useCallback((): HourlyForecast[] => {
    if (!forecastData) return [];
    
    // Obtener las próximas 8 entradas (24 horas con intervalos de 3 horas)
    return forecastData.list.slice(0, 8).map(item => ({
      time: new Date(item.dt * 1000).toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      temp: item.main.temp,
      icon: item.weather[0].icon,
      description: item.weather[0].description
    }));
  }, [forecastData]);

  const getDailyForecast = useCallback((): DailyForecast[] => {
    if (!forecastData) return [];
    
    // Agrupar por día y obtener min/max temperaturas
    const dailyData: { [key: string]: any } = {};
    
    forecastData.list.forEach(item => {
      const date = new Date(item.dt * 1000);
      const dateKey = date.toDateString();
      
      if (!dailyData[dateKey]) {
        dailyData[dateKey] = {
          date: date.toLocaleDateString('es-ES'),
          dayName: date.toLocaleDateString('es-ES', { weekday: 'long' }),
          temps: [item.main.temp],
          icon: item.weather[0].icon,
          description: item.weather[0].description
        };
      } else {
        dailyData[dateKey].temps.push(item.main.temp);
      }
    });

    return Object.values(dailyData).slice(0, 5).map((day: any) => ({
      date: day.date,
      dayName: day.dayName,
      temp_min: Math.min(...day.temps),
      temp_max: Math.max(...day.temps),
      icon: day.icon,
      description: day.description
    }));
  }, [forecastData]);

  // Cargar ciudades destacadas al inicializar
  useEffect(() => {
    const loadFeaturedCities = async () => {
      try {
        const cities = await weatherService.getFeaturedCitiesWeather();
        setCitiesWeather(cities);
      } catch (error) {
        console.error('Error loading featured cities:', error);
      }
    };

    loadFeaturedCities();
  }, []);

  // Cargar ubicación por defecto si no hay datos guardados
  useEffect(() => {
    if (!weatherData && !isLoading) {
      loadDefaultLocation();
    }
  }, [weatherData, isLoading, loadDefaultLocation]);

  const value: WeatherContextType = {
    weatherData,
    forecastData,
    citiesWeather,
    isLoading,
    error,
    searchWeather,
    getCurrentLocationWeather,
    loadDefaultLocation,
    getHourlyForecast,
    getDailyForecast,
  };

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  );
};