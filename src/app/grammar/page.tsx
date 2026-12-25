"use client";

import { useEffect, useMemo, useState } from "react";
import { CefrLevel, GRAMMAR_LESSONS } from "@/data/grammar";
import { speakEnglish } from "@/lib/speech";
import { getDoneGrammarIds, toggleDoneGrammarId } from "@/lib/storage";
import { pushCurrentProgress } from "@/lib/supabaseSync";

const LEVELS: { id: "all" | CefrLevel; label: string }[] = [
  { id: "all", label: "Tất cả (20 bài)" },
  { id: "A0", label: "A0 • Mất gốc (2)" },
  { id: "A1", label: "A1 • Cơ bản (8)" },
  { id: "A2", label: "A2 • Sơ trung cấp (5)" },
  { id: "B1", label: "B1 • Trung cấp (5)" },
];

export default function GrammarPage() {
  const [levelFilter, setLevelFilter] = useState<"all" | CefrLevel>("all");
  const [selectedId, setSelectedId] = useState(GRAMMAR_LESSONS[0].id);
  const [doneIds, setDoneIds] = useState<string[]>([]);

  useEffect(() => {
    setDoneIds(getDoneGrammarIds());
  }, []);

  const filteredLessons = useMemo(() => {
    if (levelFilter === "all") return GRAMMAR_LESSONS;
    return GRAMMAR_LESSONS.filter((l) => l.level === levelFilter);
  }, [levelFilter]);

  const activeLesson =
    filteredLessons.find((l) => l.id === selectedId) ?? filteredLessons[0];

  const isDone = doneIds.includes(activeLesson.id);

  const handleToggleDone = () => {
    setDoneIds(toggleDoneGrammarId(activeLesson.id));
    pushCurrentProgress().catch(() => {});
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Lộ trình Ngữ pháp chuẩn (A0 → B1)
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          20 chuyên đề sắp xếp theo đúng thứ tự từ mất gốc đến giao tiếp & viết câu phức thành thạo.
        </p>
      </div>

      {/* Level filter */}
      <div className="flex flex-wrap gap-2">
        {LEVELS.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            onClick={() => {
              setLevelFilter(lvl.id);
              const nextList =
                lvl.id === "all"
                  ? GRAMMAR_LESSONS
                  : GRAMMAR_LESSONS.filter((l) => l.level === lvl.id);
              if (nextList.length > 0) setSelectedId(nextList[0].id);
            }}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              levelFilter === lvl.id
                ? "bg-indigo-600 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
            }`}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      {/* Mobile lesson selector dropdown (saves scrolling past 20 lessons on phones) */}
      <div className="space-y-2 lg:hidden">
        <label htmlFor="mobLessonSelect" className="block text-xs font-semibold text-slate-500">
          Chọn nhanh bài ngữ pháp ({filteredLessons.length} bài):
        </label>
        <select
          id="mobLessonSelect"
          value={activeLesson.id}
          onChange={(e) => setSelectedId(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-indigo-500"
        >
          {filteredLessons.map((lesson) => (
            <option key={lesson.id} value={lesson.id}>
              {doneIds.includes(lesson.id) ? "✓ " : ""}Bài {lesson.order} ({lesson.level}): {lesson.title}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 lg:grid-cols-[290px_1fr]">
        {/* Lesson list (desktop sidebar) */}
        <aside className="hidden max-h-[70vh] space-y-2 overflow-y-auto pr-1 lg:block">
          {filteredLessons.map((lesson) => {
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
                  <span
                    className="mt-0.5 shrink-0 text-sm text-emerald-600"
                    title="Đã học xong"
                  >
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

          <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
            {activeLesson.summary}
          </p>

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
