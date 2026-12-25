"use client";

import { useEffect, useState } from "react";
import { GRAMMAR_LESSONS } from "@/data/grammar";
import { speakEnglish } from "@/lib/speech";
import { getDoneGrammarIds, toggleDoneGrammarId } from "@/lib/storage";

export default function GrammarPage() {
  const [selectedId, setSelectedId] = useState(GRAMMAR_LESSONS[0].id);
  const [doneIds, setDoneIds] = useState<string[]>([]);

  useEffect(() => {
    setDoneIds(getDoneGrammarIds());
  }, []);

  const activeLesson =
    GRAMMAR_LESSONS.find((l) => l.id === selectedId) ?? GRAMMAR_LESSONS[0];

  const isDone = doneIds.includes(activeLesson.id);

  const handleToggleDone = () => {
    setDoneIds(toggleDoneGrammarId(activeLesson.id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Tổng hợp Ngữ pháp Cơ bản (A1 – A2)
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Chọn từng chuyên đề bên dưới để học công thức, nghe ví dụ mẫu và tránh lỗi hay sai.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[270px_1fr]">
        {/* Lesson list */}
        <aside className="space-y-2">
          {GRAMMAR_LESSONS.map((lesson) => {
            const active = lesson.id === activeLesson.id;
            const completed = doneIds.includes(lesson.id);

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedId(lesson.id)}
                className={`flex w-full items-start justify-between gap-2 rounded-2xl border p-3.5 text-left transition ${
                  active
                    ? "border-indigo-500 bg-indigo-50/70"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-indigo-600">
                      Bài {lesson.order}
                    </span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                      {lesson.level}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {lesson.title}
                  </p>
                </div>
                {completed && (
                  <span className="mt-0.5 shrink-0 text-sm text-emerald-600" title="Đã học xong">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Lesson content */}
        <article className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                Bài {activeLesson.order} • Trình độ {activeLesson.level}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                {activeLesson.title}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{activeLesson.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={handleToggleDone}
              className={`shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                isDone
                  ? "bg-emerald-100 text-emerald-800"
                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
              }`}
            >
              {isDone ? "✓ Đã học xong bài này" : "Đánh dấu đã học xong"}
            </button>
          </div>

          {/* Summary */}
          <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
            {activeLesson.summary}
          </p>

          {/* Formulas */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              Công thức & Ví dụ
            </h3>
            <div className="space-y-3">
              {activeLesson.formulas.map((f) => (
                <div
                  key={f.label}
                  className="rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wide text-indigo-600">
                      {f.label}
                    </span>
                    <code className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-900">
                      {f.formula}
                    </code>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3.5 py-2.5">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {f.exampleEn}
                      </p>
                      <p className="text-xs text-slate-600">{f.exampleVi}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(f.exampleEn)}
                      className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-50"
                    >
                      🔊 Nghe
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Common mistakes */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              Lỗi người mới hay gặp
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {activeLesson.commonMistakes.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 p-4 text-sm"
                >
                  <p className="font-medium text-rose-600 line-through">
                    ✗ {m.wrong}
                  </p>
                  <p className="mt-1 font-semibold text-emerald-700">
                    ✓ {m.right}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {m.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
            <h3 className="text-sm font-bold text-amber-900">💡 Mẹo nhớ nhanh</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-900/90">
              {activeLesson.tips.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </div>
  );
}
