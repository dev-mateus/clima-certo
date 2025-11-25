import { ExclamationCircleIcon } from '@heroicons/react/24/outline';

export default function ApiKeyBanner({ onDemoClick }) {
  return (
    <div className="mb-8 bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-200 dark:border-yellow-800 rounded-xl p-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
        <div className="flex items-start gap-3 flex-1">
          <ExclamationCircleIcon className="w-6 h-6 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-yellow-900 dark:text-yellow-200 mb-1">
              API não configurada
            </h3>
            <p className="text-sm text-yellow-800 dark:text-yellow-300">
              Configure <code className="px-2 py-1 bg-yellow-900/10 dark:bg-yellow-100/10 rounded font-mono text-xs">VITE_OPENWEATHER_API_KEY</code> no arquivo <code className="px-2 py-1 bg-yellow-900/10 dark:bg-yellow-100/10 rounded font-mono text-xs">.env</code> para usar a API real.
            </p>
          </div>
        </div>
        <button
          onClick={onDemoClick}
          className="flex-shrink-0 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-medium rounded-lg shadow-md hover:shadow-lg transition-all active:scale-95"
        >
          Usar Modo Demo
        </button>
      </div>
    </div>
  );
}
