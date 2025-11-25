import { useState, useEffect } from 'react';
import { SunIcon, MoonIcon } from '@heroicons/react/24/solid';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import WelcomeMessage from './components/WelcomeMessage';
import ApiKeyBanner from './components/ApiKeyBanner';
import useWeather from './hooks/useWeather';

function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');
  const { weather, loading, error, fetchWeather, fetchWeatherByCoords, isApiKeyMissing, fetchDemo } = useWeather();
  const [demoMode, setDemoMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prev => {
      localStorage.setItem('darkMode', String(!prev));
      return !prev;
    });
  };

  const handleSearch = (city) => fetchWeather(city);

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocalização não é suportada pelo seu navegador.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => fetchWeatherByCoords(position.coords.latitude, position.coords.longitude),
      () => alert('Não foi possível obter sua localização. Verifique as permissões.')
    );
  };

  const handleDemoMode = () => {
    fetchDemo();
    setDemoMode(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
      <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-2xl">

          {/* Main Content Card */}
          <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-3xl shadow-xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
            <div className="p-6 sm:p-10 lg:p-12">
              {/* Header */}
              <header className="text-center mb-12 sm:mb-14">
                <div className="flex items-center justify-center gap-4 mb-5">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-sky-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <SunIcon className="w-8 h-8 sm:w-9 sm:h-9 text-white" />
                  </div>
                  <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 dark:from-sky-400 dark:to-blue-400 bg-clip-text text-transparent">
                    Clima Certo
                  </h1>
                </div>
                <p className="text-sm text-slate-400 dark:text-slate-500 font-normal">
                  Previsão do tempo precisa e em tempo real
                </p>
              </header>

              {/* API Key Warning */}
              {isApiKeyMissing && !demoMode && (
                <ApiKeyBanner onDemoClick={handleDemoMode} />
              )}

              {/* Search Bar */}
              <SearchBar
                onSearch={handleSearch}
                onUseLocation={handleUseLocation}
                disabled={loading || (isApiKeyMissing && !demoMode)}
              />

              {/* Content Area */}
              <div className="mt-8 sm:mt-10">
                {loading && <LoadingSpinner />}
                
                {error && !isApiKeyMissing && <ErrorMessage message={error} />}
                
                {weather && <WeatherCard weather={weather} />}
                
                {!weather && !loading && !error && <WelcomeMessage />}
              </div>

              {/* Footer */}
              <footer className="mt-10 sm:mt-12 pt-8 border-t border-slate-200 dark:border-slate-700">
                <div className="text-center space-y-4">
                  <p className="text-xs text-slate-500 dark:text-slate-500">
                    Dados fornecidos por{' '}
                    <a
                      href="https://openweathermap.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-600 dark:text-sky-400 hover:underline font-medium"
                    >
                      OpenWeather
                    </a>
                  </p>
                  
                  <div className="flex items-center justify-center gap-4 text-sm">
                    <a
                      href="https://github.com/dev-mateus"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                      GitHub
                    </a>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <a
                      href="mailto:mateus-ppereira@outlook.com"
                      className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Email
                    </a>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-600 pt-2">
                    © {new Date().getFullYear()} Clima Certo. Todos os direitos reservados.
                  </p>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
