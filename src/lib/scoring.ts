import { QuizResponse, LevelScore, FTNLevel, ScoreStatus, QuizResult } from '../types';
import { LEVEL_ORDER, CRITICAL_THRESHOLD, SCORE_THRESHOLDS } from './constants';

export function calculateLevelScore(
  responses: QuizResponse[],
  questions: Array<{ id: string; level: FTNLevel }>
): Record<FTNLevel, number> {
  const scores: Record<FTNLevel, number> = {
    Sales: 0,
    Profit: 0,
    Order: 0,
    Impact: 0,
    Legacy: 0,
  };

  responses.forEach((response) => {
    const question = questions.find((q) => q.id === response.questionId);
    if (question) {
      scores[question.level] += response.answer;
    }
  });

  return scores;
}

export function getScoreStatus(score: number): ScoreStatus {
  if (score < SCORE_THRESHOLDS.CRITICAL) {
    return 'Critical';
  }
  if (score < SCORE_THRESHOLDS.UNSTABLE) {
    return 'Unstable';
  }
  return 'Stable';
}

export function findVitalNeed(levelScores: Record<FTNLevel, number>): FTNLevel {
  for (const level of LEVEL_ORDER) {
    if (levelScores[level] < CRITICAL_THRESHOLD) {
      return level;
    }
  }
  return 'Legacy';
}

export function calculateQuizResult(
  responses: QuizResponse[],
  questions: Array<{ id: string; level: FTNLevel }>
): QuizResult {
  const levelScores = calculateLevelScore(responses, questions);
  const vitalNeed = findVitalNeed(levelScores);

  const allScores: LevelScore[] = LEVEL_ORDER.map((level) => ({
    level,
    score: levelScores[level],
    status: getScoreStatus(levelScores[level]),
  }));

  return {
    Sales: levelScores.Sales,
    Profit: levelScores.Profit,
    Order: levelScores.Order,
    Impact: levelScores.Impact,
    Legacy: levelScores.Legacy,
    vitalNeed,
    allScores,
  };
}

export function getStatusColor(status: ScoreStatus): string {
  switch (status) {
    case 'Critical':
      return 'text-red-600';
    case 'Unstable':
      return 'text-amber-600';
    case 'Stable':
      return 'text-green-600';
  }
}

export function getStatusBgColor(status: ScoreStatus): string {
  switch (status) {
    case 'Critical':
      return 'bg-red-50';
    case 'Unstable':
      return 'bg-amber-50';
    case 'Stable':
      return 'bg-green-50';
  }
}
