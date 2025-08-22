export interface WeatherData {
  coord: {
    lon: number;
    lat: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  base: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  visibility: number;
  wind: {
    speed: number;
    deg: number;
  };
  clouds: {
    all: number;
  };
  dt: number;
  sys: {
    type: number;
    id: number;
    country: string;
    sunrise: number;
    sunset: number;
  };
  timezone: number;
  id: number;
  name: string;
  cod: number;
}

export interface ForecastData {
  cod: string;
  message: number;
  cnt: number;
  list: Array<{
    dt: number;
    main: {
      temp: number;
      feels_like: number;
      temp_min: number;
      temp_max: number;
      pressure: number;
      sea_level: number;
      grnd_level: number;
      humidity: number;
      temp_kf: number;
    };
    weather: Array<{
      id: number;
      main: string;
      description: string;
      icon: string;
    }>;
    clouds: {
      all: number;
    };
    wind: {
      speed: number;
      deg: number;
      gust: number;
    };
    visibility: number;
    pop: number;
    sys: {
      pod: string;
    };
    dt_txt: string;
  }>;
  city: {
    id: number;
    name: string;
    coord: {
      lat: number;
      lon: number;
    };
    country: string;
    population: number;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
}

export interface HourlyForecast {
  time: string;
  temp: number;
  icon: string;
  description: string;
}

export interface DailyForecast {
  date: string;
  dayName: string;
  temp_min: number;
  temp_max: number;
  icon: string;
  description: string;
}

export interface CityWeather {
  name: string;
  country: string;
  temp: number;
  icon: string;
  description: string;
}

export type TemperatureUnit = 'celsius' | 'fahrenheit';
export type Theme = 'light' | 'dark';

export interface WeatherContextType {
  weatherData: WeatherData | null;
  forecastData: ForecastData | null;
  citiesWeather: CityWeather[];
  isLoading: boolean;
  error: string | null;
  searchWeather: (city: string) => Promise<void>;
  getCurrentLocationWeather: () => Promise<void>;
  loadDefaultLocation: () => Promise<void>;
  getHourlyForecast: () => HourlyForecast[];
  getDailyForecast: () => DailyForecast[];
}

export interface TemperatureContextType {
  unit: TemperatureUnit;
  toggleUnit: () => void;
  convertTemperature: (temp: number) => number;
  getUnitSymbol: () => string;
}

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}