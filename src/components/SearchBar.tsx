import React, { useState } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { useWeather } from '../contexts/WeatherContext';

export const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const { searchWeather, getCurrentLocationWeather, isLoading } = useWeather();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      await searchWeather(query.trim());
      setQuery('');
    }
  };

  const handleLocationClick = async () => {
    await getCurrentLocationWeather();
  };

  return (
    <div className="text-center margin-top">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar ciudad..."
          className="search-input"
          disabled={isLoading}
        />
        <div className="margin-top">
          <button type="submit" className="simple-button" disabled={isLoading}>
            <Search className="h-5 w-5" />
            Buscar
          </button>
          <button
            type="button"
            onClick={handleLocationClick}
            disabled={isLoading}
            className="simple-button"
            title="Usar mi ubicación"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5" />
            ) : (
              <MapPin className="h-5 w-5" />
            )}
            Mi ubicación
          </button>
        </div>
      </form>
    </div>
  );
};