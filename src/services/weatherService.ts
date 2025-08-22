import { WeatherData, ForecastData, CityWeather } from '../types/weather';

const API_KEY = '43f53748106c3ae1357cdf647fd41a33';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Ciudades destacadas
const FEATURED_CITIES = [
  { name: 'New York', country: 'US' },
  { name: 'Copenhagen', country: 'DK' },
  { name: 'Ho Chi Minh City', country: 'VN' }
];

class WeatherService {
  async getWeatherByCity(city: string): Promise<WeatherData> {
    const response = await fetch(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Ciudad no encontrada');
      }
      throw new Error('Error al obtener datos del clima');
    }
    
    return response.json();
  }

  async getWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('Error al obtener datos del clima');
    }
    
    return response.json();
  }

  async getForecastByCity(city: string): Promise<ForecastData> {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('Error al obtener pronóstico');
    }
    
    return response.json();
  }

  async getForecastByCoords(lat: number, lon: number): Promise<ForecastData> {
    const response = await fetch(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('Error al obtener pronóstico');
    }
    
    return response.json();
  }

  async getFeaturedCitiesWeather(): Promise<CityWeather[]> {
    const promises = FEATURED_CITIES.map(async (city) => {
      try {
        const data = await this.getWeatherByCity(`${city.name},${city.country}`);
        return {
          name: data.name,
          country: data.sys.country,
          temp: data.main.temp,
          icon: data.weather[0].icon,
          description: data.weather[0].description
        };
      } catch (error) {
        console.error(`Error fetching weather for ${city.name}:`, error);
        return {
          name: city.name,
          country: city.country,
          temp: 0,
          icon: '01d',
          description: 'No disponible'
        };
      }
    });

    return Promise.all(promises);
  }

  getWeatherIconUrl(iconCode: string): string {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }
}

export const weatherService = new WeatherService();