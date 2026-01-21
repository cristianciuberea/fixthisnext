import { ArrowRight, CheckCircle } from 'lucide-react';

interface WelcomeProps {
  onStart: () => void;
}

export function Welcome({ onStart }: WelcomeProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <div className="inline-block mb-6">
            <div className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              Fix This Next
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Descoperă cea mai vitală nevoie a afacerii tale
          </h1>

          <p className="text-xl text-slate-300 mb-12 leading-relaxed">
            Un diagnostic strategic care identifică exact pe ce trebuie să te concentrezi
            pentru a construi o afacere durabilă și profitabilă.
          </p>
        </div>

        <div className="bg-white bg-opacity-5 backdrop-blur-lg rounded-2xl p-8 md:p-12 border border-white border-opacity-10 mb-8">
          <h2 className="text-2xl font-bold text-white mb-8">Cum funcționează?</h2>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-600 text-white font-bold">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">25 de întrebări rapide</h3>
                <p className="text-slate-300">
                  Răspunde sincer cu Da sau Nu. Durată: ~3 minute.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-emerald-600 text-white font-bold">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Diagnostic clar</h3>
                <p className="text-slate-300">
                  Identificăm exact ce nivel (Vânzări → Moștenire) are nevoie de atenție acum.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-purple-600 text-white font-bold">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Plan de acțiune</h3>
                <p className="text-slate-300">
                  Primești acțiuni concrete, prioritizate, pentru următoarele 30 de zile.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white bg-opacity-5 backdrop-blur-lg rounded-2xl p-8 border border-white border-opacity-10 mb-8">
          <h2 className="text-xl font-bold text-white mb-6">Nivelurile FTN:</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex gap-3 items-start">
              <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-semibold">💰 Vânzări</p>
                <p className="text-slate-400 text-sm">Venituri stabile</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-semibold">📈 Profit</p>
                <p className="text-slate-400 text-sm">Sustenabilitate financiară</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <CheckCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-semibold">⚙️ Ordine</p>
                <p className="text-slate-400 text-sm">Procese și sisteme</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <CheckCircle className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-semibold">🌍 Impact</p>
                <p className="text-slate-400 text-sm">Diferență pentru clienți</p>
              </div>
            </div>

            <div className="flex gap-3 items-start md:col-span-2">
              <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-semibold">🏛️ Moștenire</p>
                <p className="text-slate-400 text-sm">Afacere care funcționează fără tine</p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onStart}
          className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 group"
        >
          Începe diagnoticul
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <p className="text-center text-slate-400 text-sm mt-8">
          Nu cere informații personale. Rezultatele tale sunt anonime și private.
        </p>
      </div>
    </div>
  );
}
