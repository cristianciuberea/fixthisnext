import { useState } from 'react';
import { ChevronRight, ChevronLeft, Loader2, Check, X } from 'lucide-react';
import { QuizQuestion, QuizResponse, KnowledgeSource } from '../types';
import { YES_NO_OPTIONS, LEVEL_CONFIGS, KNOWLEDGE_SOURCES } from '../lib/constants';

interface QuizProps {
  questions: QuizQuestion[];
  onComplete: (responses: QuizResponse[]) => void;
  isLoading?: boolean;
}

export function Quiz({ questions, onComplete, isLoading = false }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<QuizResponse[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [selectedKnowledgeSource, setSelectedKnowledgeSource] = useState<KnowledgeSource | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleAnswerClick = (answer: number) => {
    setSelectedAnswer(answer);
  };

  const handleNext = async () => {
    if (selectedAnswer === null || selectedKnowledgeSource === null) return;

    const newResponses = [
      ...responses,
      {
        questionId: currentQuestion.id,
        answer: selectedAnswer,
        knowledgeSource: selectedKnowledgeSource
      },
    ];
    setResponses(newResponses);

    if (currentIndex < questions.length - 1) {
      setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
        setSelectedAnswer(null);
        setSelectedKnowledgeSource(null);
      }, 300);
    } else {
      setIsSubmitting(true);
      setTimeout(() => {
        onComplete(newResponses);
      }, 500);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const newResponses = responses.filter((_, idx) => idx !== responses.length - 1);
      setResponses(newResponses);
      setCurrentIndex(currentIndex - 1);
      setSelectedAnswer(null);
      setSelectedKnowledgeSource(null);
    }
  };

  if (!currentQuestion) {
    return null;
  }

  const levelConfig = LEVEL_CONFIGS[currentQuestion.level];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-slate-400 text-sm mb-2">
                {levelConfig.labelRo} - Întrebarea {currentQuestion.question_number} din 5
              </p>
              <p className="text-slate-300 text-xs">
                Întrebare {currentIndex + 1} din {questions.length}
              </p>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-sm">{Math.round(progress)}%</p>
            </div>
          </div>

          <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white bg-opacity-5 backdrop-blur-lg rounded-2xl p-8 border border-white border-opacity-10 mb-8">
          <div className="flex items-start gap-4 mb-8">
            <span className={`text-4xl ${levelConfig.icon}`}>{levelConfig.icon}</span>
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                {currentQuestion.question_text}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => handleAnswerClick(YES_NO_OPTIONS.YES.value)}
              disabled={isSubmitting || isLoading}
              className={`p-6 rounded-xl border-3 transition-all duration-200 font-bold text-xl flex flex-col items-center justify-center gap-3 ${
                selectedAnswer === YES_NO_OPTIONS.YES.value
                  ? 'bg-emerald-600 border-emerald-500 text-white scale-105 shadow-lg shadow-emerald-500/50'
                  : 'bg-slate-700 border-slate-600 text-slate-200 hover:bg-slate-600 hover:border-slate-500'
              } ${isSubmitting || isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <Check className="w-12 h-12" />
              <span>{YES_NO_OPTIONS.YES.label}</span>
            </button>

            <button
              onClick={() => handleAnswerClick(YES_NO_OPTIONS.NO.value)}
              disabled={isSubmitting || isLoading}
              className={`p-6 rounded-xl border-3 transition-all duration-200 font-bold text-xl flex flex-col items-center justify-center gap-3 ${
                selectedAnswer === YES_NO_OPTIONS.NO.value
                  ? 'bg-red-600 border-red-500 text-white scale-105 shadow-lg shadow-red-500/50'
                  : 'bg-slate-700 border-slate-600 text-slate-200 hover:bg-slate-600 hover:border-slate-500'
              } ${isSubmitting || isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <X className="w-12 h-12" />
              <span>{YES_NO_OPTIONS.NO.label}</span>
            </button>
          </div>

          {selectedAnswer !== null && (
            <div className="mb-8 animate-fadeIn">
              <h3 className="text-lg font-semibold text-white mb-4">De unde știi asta?</h3>
              <div className="space-y-2">
                {Object.entries(KNOWLEDGE_SOURCES).map(([key, source]) => (
                  <label
                    key={key}
                    className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                      selectedKnowledgeSource === source.value
                        ? 'bg-blue-600 border-blue-500 text-white'
                        : 'bg-slate-700 border-slate-600 text-slate-200 hover:bg-slate-600 hover:border-slate-500'
                    } ${isSubmitting || isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <input
                      type="radio"
                      name="knowledgeSource"
                      value={source.value}
                      checked={selectedKnowledgeSource === source.value}
                      onChange={(e) => setSelectedKnowledgeSource(e.target.value as KnowledgeSource)}
                      disabled={isSubmitting || isLoading}
                      className="w-4 h-4 accent-blue-600"
                    />
                    <span className="font-medium">{source.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0 || isSubmitting || isLoading}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                currentIndex === 0 || isSubmitting || isLoading
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-50'
                  : 'bg-slate-700 text-white hover:bg-slate-600'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Înapoi
            </button>

            <button
              onClick={handleNext}
              disabled={selectedAnswer === null || selectedKnowledgeSource === null || isSubmitting || isLoading}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                selectedAnswer === null || selectedKnowledgeSource === null || isSubmitting || isLoading
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-50'
                  : currentIndex === questions.length - 1
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isSubmitting || isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Se procesează...
                </>
              ) : currentIndex === questions.length - 1 ? (
                <>
                  Finalizează
                  <ChevronRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  Următoarea
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap justify-center">
          {questions.map((q, idx) => (
            <div
              key={q.id}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                idx < currentIndex
                  ? 'bg-emerald-500'
                  : idx === currentIndex
                    ? 'bg-blue-500 w-8'
                    : 'bg-slate-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
