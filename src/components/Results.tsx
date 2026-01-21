import { useState } from 'react';
import { TrendingUp, AlertCircle, Zap, Download } from 'lucide-react';
import { QuizResult } from '../types';
import { LEVEL_CONFIGS } from '../lib/constants';
import { getStatusColor } from '../lib/scoring';

interface ResultsProps {
  result: QuizResult;
  onReset: () => void;
}

export function Results({ result, onReset }: ResultsProps) {
  const [showAllLevels, setShowAllLevels] = useState(false);

  const vitalConfig = LEVEL_CONFIGS[result.vitalNeed];

  const handleDownloadPDF = () => {
    const text = `Fix This Next - Raportul Tău de Diagnostic

Cea mai importantă nevoie a afacerii tale acum: ${vitalConfig.labelRo}

${vitalConfig.icon} ${vitalConfig.labelRo} - Scor: ${result[result.vitalNeed as keyof Omit<QuizResult, 'vitalNeed' | 'allScores'>]}/5

Status: ${result.allScores.find((s) => s.level === result.vitalNeed)?.status}

De ce e important?
${vitalConfig.consequence}

Ce trebuie să faci acum:
${vitalConfig.nextActions.map((action, idx) => `${idx + 1}. ${action}`).join('\n')}

Scorurile tale pe toate nivelurile:
${result.allScores.map((s) => `${LEVEL_CONFIGS[s.level].labelRo}: ${s.score}/5 (${s.status})`).join('\n')}`;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
    element.setAttribute('download', 'fix_this_next_result.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const getBgColor = (status: string) => {
    if (status === 'Critical') return 'bg-red-900/20 border-red-600';
    if (status === 'Unstable') return 'bg-amber-900/20 border-amber-600';
    return 'bg-emerald-900/20 border-emerald-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 py-12">
      <div className="max-w-4xl w-full">
        {/* Main Result */}
        <div className={`border-2 rounded-2xl p-8 md:p-12 mb-8 ${getBgColor(result.allScores.find((s) => s.level === result.vitalNeed)?.status || 'Stable')}`}>
          <div className="text-center mb-8">
            <p className="text-slate-300 text-sm uppercase tracking-wider mb-4 font-semibold">
              Cea mai vitală nevoie a afacerii tale acum
            </p>

            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="text-6xl">{vitalConfig.icon}</span>
              <div>
                <h1 className="text-5xl font-bold text-white">
                  {vitalConfig.labelRo}
                </h1>
              </div>
            </div>

            <div className="inline-flex items-center gap-3 bg-white bg-opacity-15 px-6 py-3 rounded-full border border-white border-opacity-20">
              <span className="text-3xl font-bold text-white">
                {result[result.vitalNeed as keyof Omit<QuizResult, 'vitalNeed' | 'allScores'>]}/5
              </span>
              <span className="text-lg font-semibold text-white">
                {result.allScores.find((s) => s.level === result.vitalNeed)?.status}
              </span>
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 mb-8 border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              De ce e important?
            </h2>
            <p className="text-slate-100 leading-relaxed text-lg font-medium">
              {vitalConfig.consequence}
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Ce trebuie să faci acum
            </h2>

            <div className="space-y-4">
              {vitalConfig.nextActions.map((action, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-blue-600 text-white font-bold text-sm">
                      {idx + 1}
                    </div>
                  </div>
                  <p className="text-slate-100 text-base leading-relaxed pt-1 font-medium">
                    {action}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All Scores Overview */}
        <div className="bg-white bg-opacity-5 backdrop-blur-lg rounded-2xl p-8 border border-white border-opacity-10 mb-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-6 h-6" />
              Diagnosticul complet
            </h2>
            <button
              onClick={() => setShowAllLevels(!showAllLevels)}
              className="text-blue-400 hover:text-blue-300 text-sm font-semibold"
            >
              {showAllLevels ? 'Ascunde' : 'Arată'} detalii
            </button>
          </div>

          <div className={`grid grid-cols-1 gap-4 ${showAllLevels ? '' : 'max-h-96 overflow-hidden'}`}>
            {result.allScores.map((scoreLevel) => {
              const config = LEVEL_CONFIGS[scoreLevel.level];
              const isVital = scoreLevel.level === result.vitalNeed;

              return (
                <div
                  key={scoreLevel.level}
                  className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                    isVital
                      ? 'bg-white bg-opacity-10 border-blue-500'
                      : 'bg-slate-700 border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{config.icon}</span>
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {config.labelRo}
                        </h3>
                        <p className="text-slate-400 text-sm">
                          {config.description}
                        </p>
                      </div>
                    </div>
                    {isVital && (
                      <div className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        <Zap className="w-3 h-3" />
                        Vital
                      </div>
                    )}
                  </div>

                  <div className="flex items-end gap-4">
                    <div>
                      <p className="text-4xl font-bold text-white mb-1">
                        {scoreLevel.score}
                      </p>
                      <p className="text-slate-400 text-sm">/5</p>
                    </div>

                    <div className="flex-1">
                      <div className="w-full bg-slate-600 rounded-full h-3 overflow-hidden mb-2">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            scoreLevel.status === 'Critical'
                              ? 'bg-red-500'
                              : scoreLevel.status === 'Unstable'
                                ? 'bg-amber-500'
                                : 'bg-green-500'
                          }`}
                          style={{ width: `${(scoreLevel.score / 5) * 100}%` }}
                        />
                      </div>
                      <p className={`text-sm font-semibold ${getStatusColor(scoreLevel.status)}`}>
                        {scoreLevel.status === 'Critical'
                          ? '🔴 Critic'
                          : scoreLevel.status === 'Unstable'
                            ? '🟡 Instabil'
                            : '🟢 Stabil'}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {!showAllLevels && (
            <div className="pt-4 text-center">
              <p className="text-slate-400 text-sm">
                Click pe "Arată detalii" pentru a vedea toate nivelurile...
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-4 flex-col sm:flex-row">
          <button
            onClick={handleDownloadPDF}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            <Download className="w-5 h-5" />
            Descarcă raportul
          </button>

          <button
            onClick={onReset}
            className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200"
          >
            Fă din nou diagnosticul
          </button>
        </div>

        <p className="text-center text-slate-400 text-sm mt-8">
          Ține minte: Regula de aur FTN spune că nu ar trebui să lucrezi la un nivel superior dacă un nivel inferior este slab.
        </p>
      </div>
    </div>
  );
}
