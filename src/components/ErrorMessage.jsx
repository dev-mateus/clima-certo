import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

export default function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-xl p-5" role="alert">
      <div className="flex items-start gap-3">
        <ExclamationTriangleIcon className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-red-900 dark:text-red-200 mb-1">Erro ao buscar dados</h3>
          <p className="text-sm text-red-700 dark:text-red-300">{message}</p>
        </div>
      </div>
    </div>
  );
}
