const MASTERED_VOCAB_KEY = "english_starter_mastered_vocab";
const DONE_GRAMMAR_KEY = "english_starter_done_grammar";
const QUIZ_SCORES_KEY = "english_starter_quiz_scores";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export function getMasteredVocabIds(): string[] {
  return readJson<string[]>(MASTERED_VOCAB_KEY, []);
}

export function toggleMasteredVocabId(id: string): string[] {
  const current = getMasteredVocabIds();
  const next = current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id];
  writeJson(MASTERED_VOCAB_KEY, next);
  return next;
}

export function getDoneGrammarIds(): string[] {
  return readJson<string[]>(DONE_GRAMMAR_KEY, []);
}

export function toggleDoneGrammarId(id: string): string[] {
  const current = getDoneGrammarIds();
  const next = current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id];
  writeJson(DONE_GRAMMAR_KEY, next);
  return next;
}

export function getBestQuizScores(): Record<string, number> {
  return readJson<Record<string, number>>(QUIZ_SCORES_KEY, {});
}

export function saveBestQuizScore(quizId: string, score: number): Record<string, number> {
  const current = getBestQuizScores();
  const best = Math.max(current[quizId] ?? 0, score);
  const next = { ...current, [quizId]: best };
  writeJson(QUIZ_SCORES_KEY, next);
  return next;
}
