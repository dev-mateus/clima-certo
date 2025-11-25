import { MagnifyingGlassIcon, MapPinIcon } from '@heroicons/react/24/outline';

export default function SearchBar({ onSearch, onUseLocation, disabled }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const city = e.target.city.value.trim();
    if (city) {
      onSearch(city);
      e.target.city.value = '';
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full mb-2">
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        {/* Input Container */}
        <div className="relative flex-1">
          <input
            type="text"
            name="city"
            placeholder="Buscar cidade..."
            disabled={disabled}
            className="w-full h-14 px-5 pr-14 text-base leading-relaxed rounded-xl bg-white dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 border-2 border-slate-300 dark:border-slate-600 focus:border-sky-500 dark:focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-500/30 focus:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg hover:border-sky-400 dark:hover:border-sky-500"
          />
          <button
            type="submit"
            disabled={disabled}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-lg bg-sky-500 hover:bg-sky-600 hover:scale-110 text-white transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group"
            aria-label="Buscar"
            title="Buscar cidade"
          >
            <MagnifyingGlassIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-10 right-0 bg-slate-900 dark:bg-slate-700 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
              Buscar
            </span>
          </button>
        </div>

        {/* Location Button */}
        <button
          type="button"
          onClick={onUseLocation}
          disabled={disabled}
          className="h-14 w-full sm:w-14 flex-shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-md hover:shadow-xl hover:scale-105 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group relative"
          title="Usar minha localização"
          aria-label="Usar minha localização"
        >
          <MapPinIcon className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-slate-700 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
            Usar minha localização
          </span>
        </button>
      </div>
    </form>
  );
}
