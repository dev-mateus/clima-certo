import { MapPinIcon } from '@heroicons/react/24/outline';

export default function WeatherCard({ weather }) {
  if (!weather) return null;

  const { name, sys, main, weather: weatherInfo } = weather;
  const condition = weatherInfo[0];
  const iconUrl = `https://openweathermap.org/img/wn/${condition.icon}@4x.png`;

  const stats = [
    { label: 'Sensação', value: `${Math.round(main.feels_like)}°`, icon: '🌡️' },
    { label: 'Umidade', value: `${main.humidity}%`, icon: '💧' },
    { label: 'Mínima', value: `${Math.round(main.temp_min)}°`, icon: '❄️' },
    { label: 'Máxima', value: `${Math.round(main.temp_max)}°`, icon: '🔥' },
  ];

  return (
    <div className="animate-fade-in">
      {/* Main Weather Card */}
      <div className="bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-500 rounded-2xl p-7 sm:p-9 text-white shadow-lg mb-5">
        <div className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-between gap-6 mb-8">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-2">
              <MapPinIcon className="w-5 h-5" />
              <h2 className="text-2xl sm:text-3xl font-bold">{name}</h2>
            </div>
            <p className="text-white/90 text-sm">{sys.country}</p>
          </div>
          <img
            src={iconUrl}
            alt={condition.description}
            className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-2xl"
            loading="lazy"
          />
        </div>

        <div className="text-center sm:text-left">
          <div className="flex items-start justify-center sm:justify-start gap-1 mb-3">
            <span className="text-5xl sm:text-6xl font-bold leading-none">{Math.round(main.temp)}</span>
            <span className="text-3xl sm:text-4xl font-light mt-1">°C</span>
          </div>
          <p className="text-white/90 capitalize text-base sm:text-lg">{condition.description}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 sm:gap-5">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-800/80 rounded-xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{stat.icon}</span>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
            <p className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
