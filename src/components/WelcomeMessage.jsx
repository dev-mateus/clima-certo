export default function WelcomeMessage() {
  return (
    <div className="text-center py-20 px-6">
      <div className="w-28 h-28 mx-auto mb-8 bg-gradient-to-br from-sky-200 to-blue-200 dark:from-slate-800 dark:to-slate-700 rounded-3xl flex items-center justify-center shadow-xl">
        <span className="text-6xl">🌤️</span>
      </div>
      <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4">
        Bem-vindo ao Clima Certo
      </h2>
      <p className="text-base text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
        Digite o nome de uma cidade ou use sua localização para ver a previsão do tempo atual
      </p>
    </div>
  );
}
