"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { VOCAB_ITEMS, VOCAB_TOPICS } from "@/data/vocab";
import { GRAMMAR_LESSONS } from "@/data/grammar";
import { QUIZ_SETS } from "@/data/quizzes";
import { IPA_SOUNDS, IRREGULAR_VERBS } from "@/data/ipa";
import {
  getBestQuizScores,
  getDoneGrammarIds,
  getMasteredVocabIds,
} from "@/lib/storage";

const ROADMAP_STAGES = [
  {
    level: "Chặng 1 • A0",
    title: "Nền tảng cho người mất gốc",
    desc: "Nắm 44 âm IPA để tự đọc từ điển, phân biệt từ loại S-V-O, số đếm và cách nói giờ.",
    href: "/ipa",
    cta: "Học IPA 44 âm →",
  },
  {
    level: "Chặng 2 • A1",
    title: "Giao tiếp & Ngữ pháp cơ bản",
    desc: "To Be, Đại từ, Mạo từ, Hiện tại đơn/tiếp diễn, Wh- Questions, Can/Should/Must + từ vựng đời sống.",
    href: "/grammar",
    cta: "Học 8 bài A1 →",
  },
  {
    level: "Chặng 3 • A2",
    title: "Kể chuyện quá khứ & kế hoạch",
    desc: "Giới từ In/On/At, Quá khứ đơn/tiếp diễn, Will vs Going to, So sánh hơn/nhất & 54 động từ bất quy tắc.",
    href: "/vocab",
    cta: "Luyện từ vựng & nghe gõ →",
  },
  {
    level: "Chặng 4 • B1",
    title: "Nói & viết câu phức tự nhiên",
    desc: "Hiện tại hoàn thành, V-ing/To-V, Câu điều kiện If, Câu bị động, Mệnh đề quan hệ & Từ nối.",
    href: "/quiz",
    cta: "Làm 80 câu trắc nghiệm →",
  },
];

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
  const totalQuestions = QUIZ_SETS.reduce((sum, q) => sum + q.questions.length, 0);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-blue-600 p-7 text-white shadow-sm sm:p-10">
        <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide">
          Lộ trình chuẩn A0 → A1 → A2 → B1 • Miễn phí 100%
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Học tiếng Anh bài bản từ mất gốc đến giao tiếp tự tin
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-indigo-100 sm:text-base">
          Đầy đủ từ bảng phiên âm IPA 44 âm, 54 động từ bất quy tắc, 20 bài ngữ
          pháp chuẩn CEFR, {totalVocab} từ vựng &amp; mẫu câu giao tiếp hằng ngày
          cùng chế độ luyện tập kiểu Duolingo (Ghép câu, Nối cặp, Nghe chọn, Streak &amp; XP).
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/ipa"
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
          >
            Bắt đầu từ A0 (IPA 44 âm) →
          </Link>
          <Link
            href="/vocab"
            className="rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            Học Flashcard & Nghe gõ từ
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

      {/* 4-Stage Roadmap */}
      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
          Lộ trình học đề xuất (Từ cơ bản nhất đến chi tiết)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROADMAP_STAGES.map((stage) => (
            <Link
              key={stage.level}
              href={stage.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700">
                  {stage.level}
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-indigo-700">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {stage.desc}
                </p>
              </div>
              <span className="mt-4 text-xs font-semibold text-indigo-600">
                {stage.cta}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4 Core modules */}
      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
          Kho kiến thức hiện có
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/ipa"
            className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-lg">
                🗣️
              </span>
              <div>
                <h3 className="font-bold text-slate-900 group-hover:text-indigo-700">
                  IPA ({IPA_SOUNDS.length} âm) & Động từ bất quy tắc ({IRREGULAR_VERBS.length} từ)
                </h3>
                <p className="text-xs text-slate-600">
                  Mẹo đọc từng âm tiếng Việt + tra cứu nhanh bảng V1 – V2 – V3 có phát âm.
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/vocab"
            className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-lg">
                🗂️
              </span>
              <div>
                <h3 className="font-bold text-slate-900 group-hover:text-indigo-700">
                  Từ vựng ({totalVocab} từ • {VOCAB_TOPICS.length} chủ đề)
                </h3>
                <p className="text-xs text-slate-600">
                  Flashcard US/UK, đọc chậm 0.7x, lọc từ chưa thuộc và chế độ Nghe – Gõ từ.
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/grammar"
            className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-lg">
                📘
              </span>
              <div>
                <h3 className="font-bold text-slate-900 group-hover:text-indigo-700">
                  Ngữ pháp trọn bộ ({totalGrammar} chuyên đề A0 – B1)
                </h3>
                <p className="text-xs text-slate-600">
                  Công thức rõ ràng, ví dụ song ngữ có phát âm, lỗi hay sai & mẹo nhớ.
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/quiz"
            className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-lg">
                ✅
              </span>
              <div>
                <h3 className="font-bold text-slate-900 group-hover:text-indigo-700">
                  Trắc nghiệm ({totalQuizzes} bộ đề • {totalQuestions} câu hỏi)
                </h3>
                <p className="text-xs text-slate-600">
                  Chấm điểm ngay, giải thích chi tiết từng câu bằng tiếng Việt & lưu điểm cao nhất.
                </p>
              </div>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
