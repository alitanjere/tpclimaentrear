import React from 'react';
import { CloudSun, Search, MapPin } from 'lucide-react';

export const WelcomeMessage: React.FC = () => {
  return (
    <div className="welcome-container">
      <CloudSun className="h-16 w-16" style={{ margin: '0 auto 20px' }} />
      
      <h2 className="welcome-title">Bienvenido a Weather App</h2>
      <p className="welcome-text">
        Obtén información del clima en tiempo real. Busca cualquier ciudad o usa tu ubicación actual para comenzar.
      </p>

      <div className="margin-top">
        <div className="flex-center" style={{ marginBottom: '15px' }}>
          <Search className="h-6 w-6" />
          <div>
            <h3 className="font-bold">Buscar Ciudad</h3>
            <p className="text-sm">Escribe el nombre de cualquier ciudad</p>
          </div>
        </div>

        <div className="flex-center">
          <MapPin className="h-6 w-6" />
          <div>
            <h3 className="font-bold">Mi Ubicación</h3>
            <p className="text-sm">Usa el GPS para clima local</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="flex items-center space-x-4 p-4 bg-white/5 dark:bg-gray-700/20 rounded-2xl">
          <Search className="h-8 w-8 text-blue-500 flex-shrink-0" />
          <div className="text-left">
            <h3 className="font-semibold text-gray-900 dark:text-white">Buscar Ciudad</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Escribe el nombre de cualquier ciudad
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4 p-4 bg-white/5 dark:bg-gray-700/20 rounded-2xl">
          <MapPin className="h-8 w-8 text-green-500 flex-shrink-0" />
          <div className="text-left">
            <h3 className="font-semibold text-gray-900 dark:text-white">Mi Ubicación</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Usa el GPS para clima local
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
