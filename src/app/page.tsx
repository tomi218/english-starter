"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { VOCAB_ITEMS, VOCAB_TOPICS } from "@/data/vocab";
import { GRAMMAR_LESSONS } from "@/data/grammar";
import { QUIZ_SETS } from "@/data/quizzes";
import {
  getBestQuizScores,
  getDoneGrammarIds,
  getMasteredVocabIds,
} from "@/lib/storage";

export default function HomePage() {
  const [masteredCount, setMasteredCount] = useState(0);
  const [doneGrammarCount, setDoneGrammarCount] = useState(0);
  const [completedQuizzes, setCompletedQuizzes] = useState(0);

  useEffect(() => {
    setMasteredCount(getMasteredVocabIds().length);
    setDoneGrammarCount(getDoneGrammarIds().length);
    const scores = getBestQuizScores();
    setCompletedQuizzes(Object.keys(scores).length);
  }, []);

  const totalVocab = VOCAB_ITEMS.length;
  const totalGrammar = GRAMMAR_LESSONS.length;
  const totalQuizzes = QUIZ_SETS.length;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-blue-600 p-7 text-white shadow-sm sm:p-10">
        <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide">
          Lộ trình tiếng Anh A1 – A2 cho người mới bắt đầu
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Học tiếng Anh từ gốc, dễ hiểu và miễn phí mỗi ngày
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-indigo-100 sm:text-base">
          Bắt đầu với 3 bước đơn giản: lật flashcard nghe phát âm chuẩn, nắm chắc
          ngữ pháp cốt lõi và làm trắc nghiệm có giải thích tiếng Việt chi tiết.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/vocab"
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
          >
            Học từ vựng ngay →
          </Link>
          <Link
            href="/grammar"
            className="rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            Xem ngữ pháp cơ bản
          </Link>
        </div>
      </section>

      {/* Progress summary */}
      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
          Tiến độ học của bạn
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Từ vựng đã thuộc</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {masteredCount}{" "}
              <span className="text-sm font-normal text-slate-400">
                / {totalVocab} từ
              </span>
            </p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{
                  width: `${Math.round((masteredCount / totalVocab) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Bài ngữ pháp đã học</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {doneGrammarCount}{" "}
              <span className="text-sm font-normal text-slate-400">
                / {totalGrammar} bài
              </span>
            </p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all"
                style={{
                  width: `${Math.round((doneGrammarCount / totalGrammar) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Đề trắc nghiệm đã làm</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {completedQuizzes}{" "}
              <span className="text-sm font-normal text-slate-400">
                / {totalQuizzes} đề
              </span>
            </p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-amber-500 transition-all"
                style={{
                  width: `${Math.round((completedQuizzes / totalQuizzes) * 100)}%`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main modules */}
      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
          3 phần học cốt lõi
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          <Link
            href="/vocab"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-md"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-xl">
                🗂️
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-indigo-700">
                1. Từ vựng Flashcard & Phát âm
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {VOCAB_TOPICS.length} chủ đề giao tiếp thực tế ({totalVocab} từ cốt lõi),
                phiên âm IPA, đọc giọng Anh–Mỹ / Anh–Anh và chế độ đọc chậm 0.7x.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center text-sm font-semibold text-indigo-600">
              Bắt đầu lật thẻ →
            </span>
          </Link>

          <Link
            href="/grammar"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-md"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-xl">
                📘
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-indigo-700">
                2. Tổng hợp Ngữ pháp gốc
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {totalGrammar} chuyên đề trọng tâm từ A1 đến A2: To Be, Đại từ, Mạo từ,
                các thì cơ bản, Wh- Questions, Can/Should/Must, Giới từ và So sánh.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center text-sm font-semibold text-indigo-600">
              Học ngữ pháp →
            </span>
          </Link>

          <Link
            href="/quiz"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-md"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-xl">
                ✅
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-indigo-700">
                3. Bài tập Trắc nghiệm
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {totalQuizzes} bộ đề luyện tập nhanh, chấm điểm tức thì và giải thích
                rõ ràng lý do đúng/sai bằng tiếng Việt.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center text-sm font-semibold text-indigo-600">
              Làm bài tập ngay →
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
