"use client";

import { useEffect, useMemo, useState } from "react";
import { QUIZ_SETS, QuizSet } from "@/data/quizzes";
import { VOCAB_ITEMS, VOCAB_TOPICS, VocabItem, VocabTopic } from "@/data/vocab";
import {
  DuoGameState,
  getDuoState,
  playCorrectSound,
  playWinSound,
  playWrongSound,
  recordUnitCompletion,
} from "@/lib/game";
import { pushCurrentProgress } from "@/lib/supabaseSync";
import { speakEnglish } from "@/lib/speech";
import { getBestQuizScores, saveBestQuizScore } from "@/lib/storage";

type DuoChallenge =
  | {
      type: "listen";
      word: string;
      phonetic: string;
      options: string[];
      correctAnswer: string;
      exampleEn: string;
    }
  | {
      type: "wordbank";
      promptVi: string;
      correctSentence: string;
      correctTokens: string[];
      bankTokens: { id: string; text: string }[];
    }
  | {
      type: "match";
      pairs: { id: string; en: string; vi: string }[];
    }
  | {
      type: "choice";
      promptVi: string;
      options: string[];
      correctAnswer: string;
      phonetic: string;
    };

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function tokenizeSentence(sentence: string): string[] {
  return sentence
    .replace(/[.!?,;:"“”]/g, "")
    .split(/\s+/)
    .filter(Boolean);
}

function buildDuoLesson(topic: VocabTopic): DuoChallenge[] {
  const pool = shuffle(VOCAB_ITEMS.filter((v) => v.topicId === topic.id));
  const distractorsPool = VOCAB_ITEMS.filter((v) => v.topicId !== topic.id);

  const pickDistractorMeanings = (item: VocabItem): string[] => {
    const others = shuffle([...pool.filter((x) => x.id !== item.id), ...distractorsPool]);
    const res: string[] = [];
    for (const o of others) {
      if (o.meaning !== item.meaning && !res.includes(o.meaning)) res.push(o.meaning);
      if (res.length === 3) break;
    }
    return shuffle([item.meaning, ...res]);
  };

  const pickDistractorWords = (item: VocabItem): string[] => {
    const others = shuffle([...pool.filter((x) => x.id !== item.id), ...distractorsPool]);
    const res: string[] = [];
    for (const o of others) {
      if (o.word !== item.word && !res.includes(o.word)) res.push(o.word);
      if (res.length === 3) break;
    }
    return shuffle([item.word, ...res]);
  };

  const challenges: DuoChallenge[] = [];

  // 1-2: Listen & Pick meaning
  for (const item of pool.slice(0, 2)) {
    challenges.push({
      type: "listen",
      word: item.word,
      phonetic: item.phonetic,
      options: pickDistractorMeanings(item),
      correctAnswer: item.meaning,
      exampleEn: item.exampleEn,
    });
  }

  // 3-5: Word Bank sentence builder (pick sentences with 4-9 words for crisp mobile UX)
  const goodSentences = pool.filter((item) => {
    const len = tokenizeSentence(item.exampleEn).length;
    return len >= 4 && len <= 9 && !item.exampleEn.includes("—");
  });
  for (const item of goodSentences.slice(0, 3)) {
    const tokens = tokenizeSentence(item.exampleEn);
    const bank = shuffle(
      tokens.map((text, idx) => ({ id: `${item.id}-t-${idx}`, text }))
    );
    challenges.push({
      type: "wordbank",
      promptVi: item.exampleVi,
      correctSentence: item.exampleEn,
      correctTokens: tokens,
      bankTokens: bank,
    });
  }

  // 6: Match 4 pairs
  const matchItems = pool.slice(5, 9).length === 4 ? pool.slice(5, 9) : pool.slice(0, 4);
  challenges.push({
    type: "match",
    pairs: matchItems.map((m) => ({ id: m.id, en: m.word, vi: m.meaning })),
  });

  // 7-8: Quick vocab multiple choice
  for (const item of pool.slice(9, 11)) {
    challenges.push({
      type: "choice",
      promptVi: item.meaning,
      options: pickDistractorWords(item),
      correctAnswer: item.word,
      phonetic: item.phonetic,
    });
  }

  return challenges;
}

const UNIT_ICONS = [
  "👋", "👨‍👩‍👧", "🍜", "💼", "⏰", "✈️", "🛍️", "🩺", "😊", "⚡",
  "🏠", "👕", "🌤️", "💻", "📚", "🎵", "☕", "🚌", "🚀", "💬",
];

export default function QuizPage() {
  const [mainTab, setMainTab] = useState<"duo" | "classic">("duo");
  const [duoState, setDuoState] = useState<DuoGameState>({
    xp: 0,
    streak: 0,
    lastActiveDate: "",
    completedUnits: [],
  });
  const [unlockAll, setUnlockAll] = useState(true);

  // Active Duolingo session state
  const [activeTopic, setActiveTopic] = useState<VocabTopic | null>(null);
  const [challenges, setChallenges] = useState<DuoChallenge[]>([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState<
    null | { ok: boolean; answerText: string; detailText?: string; speakText?: string }
  >(null);
  const [duoFinished, setDuoFinished] = useState(false);

  // Word bank state
  const [selectedTokens, setSelectedTokens] = useState<{ id: string; text: string }[]>([]);
  // Choice / Listen state
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  // Match pairs state
  const [selectedEnId, setSelectedEnId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPairFlash, setWrongPairFlash] = useState<string | null>(null);
  const [shuffledVi, setShuffledVi] = useState<{ id: string; vi: string }[]>([]);

  // Classic Quiz state
  const [activeQuiz, setActiveQuiz] = useState<QuizSet | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [bestScores, setBestScores] = useState<Record<string, number>>({});

  useEffect(() => {
    setDuoState(getDuoState());
    setBestScores(getBestQuizScores());
  }, []);

  const currentChallenge = challenges[stepIdx];

  // Prepare per-step state when challenge changes
  useEffect(() => {
    if (!currentChallenge) return;
    setSelectedTokens([]);
    setPickedOption(null);
    setSelectedEnId(null);
    setMatchedIds([]);
    setWrongPairFlash(null);
    setFeedback(null);

    if (currentChallenge.type === "listen") {
      speakEnglish(currentChallenge.word, { accent: "en-US", rate: 0.95 });
    } else if (currentChallenge.type === "match") {
      setShuffledVi(shuffle(currentChallenge.pairs.map((p) => ({ id: p.id, vi: p.vi }))));
    }
  }, [stepIdx, currentChallenge]);

  const startDuoUnit = (topic: VocabTopic) => {
    const built = buildDuoLesson(topic);
    setActiveTopic(topic);
    setChallenges(built);
    setStepIdx(0);
    setHearts(5);
    setCorrectCount(0);
    setFeedback(null);
    setDuoFinished(false);
  };

  const handleCheckAnswer = () => {
    if (!currentChallenge || feedback) return;

    if (currentChallenge.type === "listen") {
      if (!pickedOption) return;
      const ok = pickedOption === currentChallenge.correctAnswer;
      if (ok) {
        playCorrectSound();
        setCorrectCount((c) => c + 1);
      } else {
        playWrongSound();
        setHearts((h) => Math.max(0, h - 1));
      }
      setFeedback({
        ok,
        answerText: `${currentChallenge.word} ${currentChallenge.phonetic} — ${currentChallenge.correctAnswer}`,
        detailText: currentChallenge.exampleEn,
        speakText: currentChallenge.word,
      });
    } else if (currentChallenge.type === "choice") {
      if (!pickedOption) return;
      const ok = pickedOption === currentChallenge.correctAnswer;
      if (ok) {
        playCorrectSound();
        setCorrectCount((c) => c + 1);
      } else {
        playWrongSound();
        setHearts((h) => Math.max(0, h - 1));
      }
      setFeedback({
        ok,
        answerText: `${currentChallenge.correctAnswer} ${currentChallenge.phonetic} — ${currentChallenge.promptVi}`,
        speakText: currentChallenge.correctAnswer,
      });
    } else if (currentChallenge.type === "wordbank") {
      if (selectedTokens.length === 0) return;
      const userSent = selectedTokens.map((t) => t.text).join(" ").toLowerCase();
      const expected = currentChallenge.correctTokens.join(" ").toLowerCase();
      const ok = userSent === expected;
      if (ok) {
        playCorrectSound();
        setCorrectCount((c) => c + 1);
        speakEnglish(currentChallenge.correctSentence);
      } else {
        playWrongSound();
        setHearts((h) => Math.max(0, h - 1));
      }
      setFeedback({
        ok,
        answerText: currentChallenge.correctSentence,
        speakText: currentChallenge.correctSentence,
      });
    }
  };

  const handleMatchViClick = (viId: string) => {
    if (!selectedEnId || matchedIds.includes(viId) || !currentChallenge || currentChallenge.type !== "match") {
      return;
    }
    if (selectedEnId === viId) {
      playCorrectSound();
      const nextMatched = [...matchedIds, viId];
      setMatchedIds(nextMatched);
      setSelectedEnId(null);
      if (nextMatched.length === currentChallenge.pairs.length) {
        setCorrectCount((c) => c + 1);
        setFeedback({ ok: true, answerText: "Nối chính xác cả 4 cặp từ!" });
      }
    } else {
      playWrongSound();
      setHearts((h) => Math.max(0, h - 1));
      setWrongPairFlash(viId);
      setTimeout(() => setWrongPairFlash(null), 500);
    }
  };

  const handleContinueDuo = () => {
    if (!activeTopic) return;
    if (hearts === 0 || stepIdx + 1 >= challenges.length) {
      const earnedXp = correctCount * 10 + (hearts > 0 ? 20 : 0);
      if (hearts > 0) {
        playWinSound();
        setDuoState(recordUnitCompletion(activeTopic.id, earnedXp));
        pushCurrentProgress().catch(() => {});
      }
      setDuoFinished(true);
    } else {
      setStepIdx((i) => i + 1);
    }
  };

  // Classic quiz handlers
  const startClassicQuiz = (quiz: QuizSet) => {
    setActiveQuiz(quiz);
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  const handleSelectClassicOption = (index: number) => {
    if (selectedOption !== null || !activeQuiz) return;
    setSelectedOption(index);
    if (index === activeQuiz.questions[questionIndex].correctIndex) {
      playCorrectSound();
      setScore((prev) => prev + 1);
    } else {
      playWrongSound();
    }
  };

  const handleNextClassic = () => {
    if (!activeQuiz) return;
    if (questionIndex + 1 >= activeQuiz.questions.length) {
      setBestScores(saveBestQuizScore(activeQuiz.id, score));
      pushCurrentProgress().catch(() => {});
      playWinSound();
      setIsFinished(true);
    } else {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const earnedXpSummary = useMemo(
    () => correctCount * 10 + (hearts > 0 ? 20 : 0),
    [correctCount, hearts]
  );

  // ==================== DUOLINGO ACTIVE GAMEPLAY SCREEN ====================
  if (activeTopic) {
    if (duoFinished) {
      const passed = hearts > 0;
      const pct = Math.round((correctCount / Math.max(1, challenges.length)) * 100);
      return (
        <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-50 text-4xl">
            {passed ? "🦉" : "💔"}
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
            {passed ? "Hoàn thành bài học!" : "Hết tim mất rồi!"}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{activeTopic.name}</p>

          <div className="my-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <p className="text-xs font-bold uppercase text-amber-700">Điểm XP</p>
              <p className="mt-1 text-2xl font-extrabold text-amber-600">
                +{earnedXpSummary} XP
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-xs font-bold uppercase text-emerald-700">Độ chính xác</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-600">{pct}%</p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => startDuoUnit(activeTopic)}
              className="w-full rounded-2xl bg-emerald-500 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-600"
            >
              Chơi lại bộ câu mới
            </button>
            <button
              type="button"
              onClick={() => setActiveTopic(null)}
              className="w-full rounded-2xl border border-slate-200 bg-white py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              Quay về bản đồ chặng
            </button>
          </div>
        </div>
      );
    }

    const progressPct = Math.round(((stepIdx + (feedback ? 1 : 0)) / challenges.length) * 100);

    return (
      <div className="mx-auto max-w-xl space-y-5 pb-28">
        {/* Top Duolingo progress + hearts */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTopic(null)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-500 hover:text-slate-900"
            title="Thoát"
          >
            ✕
          </button>
          <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${Math.max(8, progressPct)}%` }}
            />
          </div>
          <span className="shrink-0 text-sm font-extrabold text-rose-500">
            ❤️ {hearts}
          </span>
        </div>

        {/* Challenge Body */}
        {currentChallenge && (
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
            {/* 1. LISTEN */}
            {currentChallenge.type === "listen" && (
              <div className="space-y-5">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  🎧 Nghe và chọn nghĩa tiếng Việt đúng
                </p>
                <div className="flex items-center justify-center gap-3 py-3">
                  <button
                    type="button"
                    onClick={() => speakEnglish(currentChallenge.word, { rate: 1 })}
                    className="flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-600 text-3xl text-white shadow-md transition active:scale-95 hover:bg-indigo-700"
                  >
                    🔊
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(currentChallenge.word, { rate: 0.65 })}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-indigo-200 bg-indigo-50 text-xl transition active:scale-95 hover:bg-indigo-100"
                    title="Nghe chậm"
                  >
                    🐢
                  </button>
                </div>
                <div className="grid gap-2.5">
                  {currentChallenge.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => setPickedOption(opt)}
                      className={`w-full rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-bold transition ${
                        pickedOption === opt
                          ? "border-indigo-500 bg-indigo-50 text-indigo-900"
                          : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 2. WORD BANK */}
            {currentChallenge.type === "wordbank" && (
              <div className="space-y-5">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  🧩 Ghép các từ thành câu tiếng Anh đúng
                </p>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Dịch câu này sang tiếng Anh:</p>
                  <p className="mt-1 text-base font-bold text-slate-900">
                    “{currentChallenge.promptVi}”
                  </p>
                </div>

                {/* Answer drop zone */}
                <div className="flex min-h-[68px] flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/50 p-3">
                  {selectedTokens.length === 0 ? (
                    <span className="text-xs text-slate-400">
                      Bấm vào các từ bên dưới để ghép câu...
                    </span>
                  ) : (
                    selectedTokens.map((tok) => (
                      <button
                        key={tok.id}
                        type="button"
                        disabled={Boolean(feedback)}
                        onClick={() =>
                          setSelectedTokens((prev) => prev.filter((t) => t.id !== tok.id))
                        }
                        className="rounded-xl border-2 border-indigo-300 bg-white px-3.5 py-2 text-sm font-bold text-indigo-900 shadow-xs"
                      >
                        {tok.text}
                      </button>
                    ))
                  )}
                </div>

                {/* Word bank chips */}
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  {currentChallenge.bankTokens.map((tok) => {
                    const used = selectedTokens.some((t) => t.id === tok.id);
                    return (
                      <button
                        key={tok.id}
                        type="button"
                        disabled={used || Boolean(feedback)}
                        onClick={() => {
                          speakEnglish(tok.text);
                          setSelectedTokens((prev) => [...prev, tok]);
                        }}
                        className={`rounded-xl border-2 px-3.5 py-2 text-sm font-bold transition ${
                          used
                            ? "border-slate-200 bg-slate-100 text-transparent"
                            : "border-slate-200 bg-white text-slate-800 shadow-xs hover:border-indigo-400 active:scale-95"
                        }`}
                      >
                        {tok.text}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. MATCH PAIRS */}
            {currentChallenge.type === "match" && (
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                  🔗 Nối cặp từ Anh – Việt tương ứng ({matchedIds.length}/4)
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2.5">
                    {currentChallenge.pairs.map((p) => {
                      const done = matchedIds.includes(p.id);
                      const active = selectedEnId === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          disabled={done}
                          onClick={() => {
                            setSelectedEnId(p.id);
                            speakEnglish(p.en);
                          }}
                          className={`w-full rounded-2xl border-2 px-3 py-3 text-center text-sm font-bold transition ${
                            done
                              ? "border-emerald-200 bg-emerald-50 text-emerald-500 opacity-60"
                              : active
                                ? "border-indigo-500 bg-indigo-50 text-indigo-900"
                                : "border-slate-200 bg-white text-slate-900 hover:border-indigo-300"
                          }`}
                        >
                          {p.en}
                        </button>
                      );
                    })}
                  </div>
                  <div className="space-y-2.5">
                    {shuffledVi.map((p) => {
                      const done = matchedIds.includes(p.id);
                      const flashErr = wrongPairFlash === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          disabled={done}
                          onClick={() => handleMatchViClick(p.id)}
                          className={`w-full rounded-2xl border-2 px-3 py-3 text-center text-sm font-semibold transition ${
                            done
                              ? "border-emerald-200 bg-emerald-50 text-emerald-500 opacity-60"
                              : flashErr
                                ? "border-rose-500 bg-rose-50 text-rose-700"
                                : "border-slate-200 bg-white text-slate-700 hover:border-amber-400"
                          }`}
                        >
                          {p.vi}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 4. QUICK CHOICE */}
            {currentChallenge.type === "choice" && (
              <div className="space-y-5">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  ✅ Chọn từ tiếng Anh đúng nghĩa sau
                </p>
                <h2 className="rounded-2xl bg-slate-50 py-5 text-center text-xl font-extrabold text-slate-900">
                  “{currentChallenge.promptVi}”
                </h2>
                <div className="grid grid-cols-2 gap-2.5">
                  {currentChallenge.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => {
                        setPickedOption(opt);
                        speakEnglish(opt);
                      }}
                      className={`rounded-2xl border-2 px-4 py-4 text-center text-sm font-bold transition ${
                        pickedOption === opt
                          ? "border-indigo-500 bg-indigo-50 text-indigo-900"
                          : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Fixed Bottom Duolingo Check / Feedback Bar */}
        <div
          className={`fixed inset-x-0 bottom-14 z-30 border-t px-4 py-3.5 md:bottom-0 ${
            feedback
              ? feedback.ok
                ? "border-emerald-200 bg-emerald-50"
                : "border-rose-200 bg-rose-50"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
            {feedback ? (
              <>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p
                      className={`text-sm font-extrabold ${
                        feedback.ok ? "text-emerald-800" : "text-rose-800"
                      }`}
                    >
                      {feedback.ok ? "🎉 Chính xác! +10 XP" : "✗ Chưa đúng rồi!"}
                    </p>
                    {feedback.speakText && (
                      <button
                        type="button"
                        onClick={() => speakEnglish(feedback.speakText!)}
                        className="rounded-lg bg-white/80 px-2 py-0.5 text-xs font-bold text-indigo-700 ring-1 ring-slate-200 hover:bg-white"
                      >
                        🔊 Nghe lại
                      </button>
                    )}
                  </div>
                  <p
                    className={`mt-0.5 text-xs font-bold ${
                      feedback.ok ? "text-emerald-900" : "text-rose-800"
                    }`}
                  >
                    Đáp án: {feedback.answerText}
                  </p>
                  {feedback.detailText && (
                    <p className="mt-0.5 truncate text-[11px] text-slate-600">
                      VD: “{feedback.detailText}”
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleContinueDuo}
                  className={`shrink-0 rounded-2xl px-6 py-2.5 text-sm font-extrabold text-white shadow-sm ${
                    feedback.ok
                      ? "bg-emerald-500 hover:bg-emerald-600"
                      : "bg-rose-500 hover:bg-rose-600"
                  }`}
                >
                  Tiếp tục →
                </button>
              </>
            ) : (
              currentChallenge?.type !== "match" && (
                <button
                  type="button"
                  disabled={
                    (currentChallenge?.type === "wordbank" && selectedTokens.length === 0) ||
                    ((currentChallenge?.type === "listen" || currentChallenge?.type === "choice") &&
                      !pickedOption)
                  }
                  onClick={handleCheckAnswer}
                  className="w-full rounded-2xl bg-emerald-500 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-sm transition hover:bg-emerald-600 disabled:bg-slate-200 disabled:text-slate-400"
                >
                  Kiểm tra
                </button>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==================== CLASSIC QUIZ ACTIVE SCREEN ====================
  if (activeQuiz) {
    if (isFinished) {
      const total = activeQuiz.questions.length;
      const percent = Math.round((score / total) * 100);
      return (
        <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xs">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-3xl">
            {percent >= 80 ? "🎉" : percent >= 50 ? "👍" : "💪"}
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Hoàn thành: {activeQuiz.title}
          </h1>
          <div className="my-6 rounded-2xl bg-slate-50 py-5">
            <p className="text-4xl font-bold text-indigo-700">
              {score} / {total}
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-600">Đúng {percent}%</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => startClassicQuiz(activeQuiz)}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Làm lại đề này
            </button>
            <button
              type="button"
              onClick={() => setActiveQuiz(null)}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700"
            >
              Chọn bộ đề khác
            </button>
          </div>
        </div>
      );
    }

    const currentQuestion = activeQuiz.questions[questionIndex];
    const answered = selectedOption !== null;
    const isCorrect = selectedOption === currentQuestion.correctIndex;

    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setActiveQuiz(null)}
            className="text-sm font-medium text-slate-500 hover:text-slate-900"
          >
            ← Quay lại danh sách đề
          </button>
          <span className="text-xs font-semibold text-slate-500">
            Câu {questionIndex + 1} / {activeQuiz.questions.length}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all"
            style={{
              width: `${Math.round(((questionIndex + 1) / activeQuiz.questions.length) * 100)}%`,
            }}
          />
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
            {activeQuiz.title}
          </p>
          <h2 className="mt-2 text-lg font-bold text-slate-900 sm:text-xl">
            {currentQuestion.question}
          </h2>
          <div className="mt-5 space-y-3">
            {currentQuestion.options.map((opt, idx) => {
              let style =
                "border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40";
              if (answered) {
                if (idx === currentQuestion.correctIndex) {
                  style = "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
                } else if (idx === selectedOption) {
                  style = "border-rose-400 bg-rose-50 text-rose-900";
                } else {
                  style = "border-slate-200 bg-slate-50 text-slate-400";
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectClassicOption(idx)}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm transition ${style}`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/20 text-xs font-bold">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
          {answered && (
            <div
              className={`mt-5 rounded-2xl p-4 text-sm ${
                isCorrect
                  ? "border border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border border-rose-200 bg-rose-50 text-rose-900"
              }`}
            >
              <p className="font-bold">{isCorrect ? "✓ Chính xác!" : "✗ Chưa đúng rồi"}</p>
              <p className="mt-1 leading-relaxed">{currentQuestion.explanation}</p>
            </div>
          )}
          {answered && (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleNextClassic}
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
              >
                {questionIndex + 1 >= activeQuiz.questions.length
                  ? "Xem kết quả →"
                  : "Câu tiếp theo →"}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==================== HUB: DUOLINGO PATH + CLASSIC QUIZZES ====================
  return (
    <div className="space-y-6">
      {/* Gamification Stats Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-4 text-sm font-extrabold">
          <span className="text-amber-500">🔥 {duoState.streak} ngày</span>
          <span className="text-indigo-600">⚡ {duoState.xp} XP</span>
          <span className="text-emerald-600">
            🏆 {duoState.completedUnits.length}/{VOCAB_TOPICS.length} chặng
          </span>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setMainTab("duo")}
            className={`rounded-lg px-3 py-1.5 transition ${
              mainTab === "duo"
                ? "bg-emerald-500 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            🦉 Chơi kiểu Duolingo (20 chặng)
          </button>
          <button
            type="button"
            onClick={() => setMainTab("classic")}
            className={`rounded-lg px-3 py-1.5 transition ${
              mainTab === "classic"
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            📝 8 Đề Ngữ pháp (80 câu)
          </button>
        </div>
      </div>

      {mainTab === "duo" ? (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Lộ trình luyện tập 500 từ &amp; câu (Kiểu Duolingo)
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                Mỗi chặng gồm 4 trò chơi trộn lẫn: Nghe chọn nghĩa, Ghép câu Word Bank, Nối cặp từ &amp; Trắc nghiệm nhanh.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setUnlockAll((u) => !u)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-emerald-400"
            >
              {unlockAll ? "🔓 Đang mở tự do cả 20 chặng" : "🔒 Chế độ mở dần từng chặng"}
            </button>
          </div>

          {/* Zic-zac Duolingo Learning Path */}
          <div className="mx-auto flex max-w-md flex-col items-center gap-5 py-2">
            {VOCAB_TOPICS.map((topic, idx) => {
              const completed = duoState.completedUnits.includes(topic.id);
              const prevDone =
                idx === 0 || duoState.completedUnits.includes(VOCAB_TOPICS[idx - 1].id);
              const unlocked = unlockAll || completed || prevDone;
              const offsetClass =
                idx % 4 === 1
                  ? "translate-x-10"
                  : idx % 4 === 3
                    ? "-translate-x-10"
                    : "translate-x-0";

              return (
                <div
                  key={topic.id}
                  className={`flex flex-col items-center transition ${offsetClass}`}
                >
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => startDuoUnit(topic)}
                    className={`relative flex h-20 w-20 items-center justify-center rounded-full border-b-4 text-3xl shadow-md transition active:translate-y-0.5 ${
                      completed
                        ? "border-amber-500 bg-amber-400 text-white"
                        : unlocked
                          ? "border-emerald-700 bg-emerald-500 text-white hover:bg-emerald-400"
                          : "cursor-not-allowed border-slate-300 bg-slate-200 text-slate-400"
                    }`}
                  >
                    <span>{UNIT_ICONS[idx % UNIT_ICONS.length]}</span>
                    {completed && (
                      <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs shadow">
                        ⭐
                      </span>
                    )}
                  </button>
                  <p className="mt-2 text-center text-xs font-extrabold text-slate-800">
                    Chặng {idx + 1}: {topic.name}
                  </p>
                  <span className="text-[11px] text-slate-400">
                    25 từ &amp; câu • {topic.badge}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-3">
          {QUIZ_SETS.map((quiz) => {
            const best = bestScores[quiz.id];
            return (
              <div
                key={quiz.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                      {quiz.category} • {quiz.level}
                    </span>
                    {best !== undefined && (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                        Cao nhất: {best}/{quiz.questions.length}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-slate-900">{quiz.title}</h2>
                  <p className="mt-1.5 text-sm text-slate-600">{quiz.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => startClassicQuiz(quiz)}
                  className="mt-5 w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  {best !== undefined ? "Làm lại đề này" : "Bắt đầu làm bài"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
