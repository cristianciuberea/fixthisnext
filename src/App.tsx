import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { Welcome } from './components/Welcome';
import { Quiz } from './components/Quiz';
import { Results } from './components/Results';
import { QuizQuestion, QuizResponse, QuizResult } from './types';
import { supabase } from './lib/supabase';
import { calculateQuizResult } from './lib/scoring';

type AppState = 'welcome' | 'quiz' | 'results';

function App() {
  const [state, setState] = useState<AppState>('welcome');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const { data, error: dbError } = await supabase
        .from('quiz_questions')
        .select('*')
        .order('level_index', { ascending: true })
        .order('question_number', { ascending: true });

      if (dbError) throw dbError;

      if (!data || data.length === 0) {
        setError('Întrebările quizului nu au putut fi încărcate.');
        return;
      }

      setQuestions(
        data.map((q) => ({
          id: q.id,
          level: q.level,
          level_index: q.level_index,
          question_text: q.question_text,
          question_number: q.question_number,
        }))
      );
    } catch (err) {
      console.error('Error loading questions:', err);
      setError('A apărut o eroare la încărcarea întrebărilor.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartQuiz = () => {
    setState('quiz');
  };

  const handleQuizComplete = async (responses: QuizResponse[]) => {
    try {
      const quizResult = calculateQuizResult(responses, questions);
      setResult(quizResult);
      setState('results');

      const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      await supabase.from('quiz_responses').insert(
        responses.map((r) => ({
          session_id: sessionId,
          question_id: r.questionId,
          answer_score: r.answer,
          knowledge_source: r.knowledgeSource,
        }))
      );

      await supabase.from('quiz_results').insert({
        session_id: sessionId,
        sales_score: quizResult.Sales,
        profit_score: quizResult.Profit,
        order_score: quizResult.Order,
        impact_score: quizResult.Impact,
        legacy_score: quizResult.Legacy,
        vital_need: quizResult.vitalNeed,
      });
    } catch (err) {
      console.error('Error saving results:', err);
    }
  };

  const handleReset = () => {
    setState('welcome');
    setResult(null);
  };

  if (isLoading && state === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-white text-lg">Se încarcă...</p>
        </div>
      </div>
    );
  }

  if (error && state === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-4">{error}</p>
          <button
            onClick={loadQuestions}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg"
          >
            Încearcă din nou
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {state === 'welcome' && <Welcome onStart={handleStartQuiz} />}
      {state === 'quiz' && (
        <Quiz questions={questions} onComplete={handleQuizComplete} isLoading={isLoading} />
      )}
      {state === 'results' && result && (
        <Results result={result} onReset={handleReset} />
      )}
    </>
  );
}

export default App;
