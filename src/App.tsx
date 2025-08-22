import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { TemperatureProvider } from './contexts/TemperatureContext';
import { WeatherProvider } from './contexts/WeatherContext';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { HourlyForecast } from './components/HourlyForecast';
import { DailyForecast } from './components/DailyForecast';
import { FeaturedCities } from './components/FeaturedCities';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { WelcomeMessage } from './components/WelcomeMessage';
import { useWeather } from './contexts/WeatherContext';

const WeatherApp: React.FC = () => {
  const { weatherData, isLoading, error } = useWeather();

  return (
    <div className="min-h-screen">
      <div style={{padding: '20px'}}>
        <Header />
        
        <main className="margin-top">
          <SearchBar />
          
          {isLoading && <LoadingSpinner />}
          
          {error && <ErrorMessage message={error} />}
          
          {!isLoading && !error && weatherData && (
            <>
              <WeatherCard />
              <HourlyForecast />
              <DailyForecast />
            </>
          )}
          
          <FeaturedCities />
          
          {!isLoading && !error && !weatherData && <WelcomeMessage />}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <TemperatureProvider>
        <WeatherProvider>
          <WeatherApp />
        </WeatherProvider>
      </TemperatureProvider>
    </ThemeProvider>
  );
}

export default App;