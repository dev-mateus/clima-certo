export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12" role="status" aria-live="polite">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-sky-200 dark:border-slate-700 rounded-full"></div>
        <div className="w-16 h-16 border-4 border-sky-500 dark:border-sky-400 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
      </div>
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">Carregando...</p>
    </div>
  );
}
