"use client";

import { useEffect, useState } from "react";
import { QUIZ_SETS, QuizSet } from "@/data/quizzes";
import { getBestQuizScores, saveBestQuizScore } from "@/lib/storage";

export default function QuizPage() {
  const [activeQuiz, setActiveQuiz] = useState<QuizSet | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [bestScores, setBestScores] = useState<Record<string, number>>({});

  useEffect(() => {
    setBestScores(getBestQuizScores());
  }, []);

  const startQuiz = (quiz: QuizSet) => {
    setActiveQuiz(quiz);
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  const handleSelectOption = (index: number) => {
    if (selectedOption !== null || !activeQuiz) return;
    setSelectedOption(index);
    const currentQuestion = activeQuiz.questions[questionIndex];
    if (index === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (!activeQuiz) return;
    const isLast = questionIndex + 1 >= activeQuiz.questions.length;
    if (isLast) {
      const updated = saveBestQuizScore(activeQuiz.id, score);
      setBestScores(updated);
      setIsFinished(true);
    } else {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  if (!activeQuiz) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Bài tập Trắc nghiệm
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Chọn một bộ đề bên dưới để kiểm tra kiến thức và xem giải thích chi tiết từng câu.
          </p>
        </div>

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

                  <h2 className="mt-3 text-lg font-bold text-slate-900">
                    {quiz.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    {quiz.description}
                  </p>
                  <p className="mt-3 text-xs font-medium text-slate-400">
                    {quiz.questions.length} câu hỏi trắc nghiệm
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => startQuiz(quiz)}
                  className="mt-5 w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  {best !== undefined ? "Làm lại đề này" : "Bắt đầu làm bài"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (isFinished) {
    const total = activeQuiz.questions.length;
    const percent = Math.round((score / total) * 100);
    const message =
      percent >= 80
        ? "Xuất sắc! Bạn nắm rất chắc phần này rồi."
        : percent >= 50
          ? "Khá tốt! Ôn thêm một chút nữa là hoàn hảo."
          : "Không sao cả, hãy xem lại lý thuyết và thử lại nhé!";

    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-3xl">
          {percent >= 80 ? "🎉" : percent >= 50 ? "👍" : "💪"}
        </div>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">
          Hoàn thành: {activeQuiz.title}
        </h1>
        <p className="mt-2 text-sm text-slate-600">{message}</p>

        <div className="my-6 rounded-2xl bg-slate-50 py-5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Điểm số của bạn
          </p>
          <p className="mt-1 text-4xl font-bold text-indigo-700">
            {score} / {total}
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-600">
            Đúng {percent}%
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => startQuiz(activeQuiz)}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Làm lại đề này
          </button>
          <button
            type="button"
            onClick={() => setActiveQuiz(null)}
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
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

      {/* Progress bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all"
          style={{
            width: `${Math.round(((questionIndex + 1) / activeQuiz.questions.length) * 100)}%`,
          }}
        />
      </div>

      {/* Question card */}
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
                onClick={() => handleSelectOption(idx)}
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

        {/* Explanation */}
        {answered && (
          <div
            className={`mt-5 rounded-2xl p-4 text-sm ${
              isCorrect
                ? "border border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border border-rose-200 bg-rose-50 text-rose-900"
            }`}
          >
            <p className="font-bold">
              {isCorrect ? "✓ Chính xác!" : "✗ Chưa đúng rồi"}
            </p>
            <p className="mt-1 leading-relaxed">{currentQuestion.explanation}</p>
          </div>
        )}

        {answered && (
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={handleNextQuestion}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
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
