"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { VOCAB_ITEMS, VOCAB_TOPICS } from "@/data/vocab";
import { Accent, isSpeechSupported, speakEnglish } from "@/lib/speech";
import { getMasteredVocabIds, toggleMasteredVocabId } from "@/lib/storage";
import { pushCurrentProgress } from "@/lib/supabaseSync";

export default function VocabPage() {
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [studyMode, setStudyMode] = useState<"flashcard" | "dictation">("flashcard");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [dictationInput, setDictationInput] = useState("");
  const [dictationResult, setDictationResult] = useState<"idle" | "correct" | "wrong">("idle");
  const [accent, setAccent] = useState<Accent>("en-US");
  const [slowMode, setSlowMode] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [speechReady, setSpeechReady] = useState(true);

  useEffect(() => {
    setMasteredIds(getMasteredVocabIds());
    setSpeechReady(isSpeechSupported());
  }, []);

  const filteredItems = useMemo(() => {
    const byTopic =
      selectedTopic === "all"
        ? VOCAB_ITEMS
        : VOCAB_ITEMS.filter((item) => item.topicId === selectedTopic);

    if (!onlyUnmastered) return byTopic;
    return byTopic.filter((item) => !masteredIds.includes(item.id));
  }, [selectedTopic, onlyUnmastered, masteredIds]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredItems.length - 1));
  const currentCard = filteredItems[safeIndex];

  const resetCardState = () => {
    setIsFlipped(false);
    setDictationInput("");
    setDictationResult("idle");
  };

  const handleSelectTopic = (topicId: string) => {
    setSelectedTopic(topicId);
    setCurrentIndex(0);
    resetCardState();
  };

  const handleNext = useCallback(() => {
    if (filteredItems.length === 0) return;
    resetCardState();
    setCurrentIndex((prev) => (prev + 1) % filteredItems.length);
  }, [filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (filteredItems.length === 0) return;
    resetCardState();
    setCurrentIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  }, [filteredItems.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (studyMode === "flashcard" && e.code === "Space") {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.code === "ArrowRight") {
        handleNext();
      } else if (e.code === "ArrowLeft") {
        handlePrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, handlePrev, studyMode]);

  const handleSpeak = (text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    speakEnglish(text, { accent, rate: slowMode ? 0.7 : 1 });
  };

  const handleToggleMastered = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setMasteredIds(toggleMasteredVocabId(id));
    pushCurrentProgress().catch(() => {});
  };

  const handleCheckDictation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCard) return;
    const expected = currentCard.word.trim().toLowerCase();
    const actual = dictationInput.trim().toLowerCase();
    setDictationResult(actual === expected ? "correct" : "wrong");
  };

  const masteredInCurrentFilter = filteredItems.filter((item) =>
    masteredIds.includes(item.id)
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Từ vựng Flashcard & Nghe gõ từ
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Lật thẻ để nhớ nghĩa hoặc chuyển sang chế độ Nghe – Gõ từ để nhớ mặt chữ & phát âm.
          </p>
        </div>

        {/* Voice controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setAccent("en-US")}
              className={`rounded-lg px-2.5 py-1 transition ${
                accent === "en-US"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Anh – Mỹ (US)
            </button>
            <button
              type="button"
              onClick={() => setAccent("en-GB")}
              className={`rounded-lg px-2.5 py-1 transition ${
                accent === "en-GB"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Anh – Anh (UK)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSlowMode((prev) => !prev)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
              slowMode
                ? "border-amber-300 bg-amber-50 text-amber-800"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            {slowMode ? "🐢 Đọc chậm (0.7x)" : "⚡ Tốc độ chuẩn (1.0x)"}
          </button>
        </div>
      </div>

      {/* Mode & unmastered filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setStudyMode("flashcard");
              resetCardState();
            }}
            className={`rounded-lg px-3.5 py-1.5 transition ${
              studyMode === "flashcard"
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            🗂️ Lật Flashcard
          </button>
          <button
            type="button"
            onClick={() => {
              setStudyMode("dictation");
              resetCardState();
            }}
            className={`rounded-lg px-3.5 py-1.5 transition ${
              studyMode === "dictation"
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            🎧 Nghe & Gõ từ
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setOnlyUnmastered((prev) => !prev);
            setCurrentIndex(0);
            resetCardState();
          }}
          className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition ${
            onlyUnmastered
              ? "border-emerald-400 bg-emerald-50 text-emerald-800"
              : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
          }`}
        >
          {onlyUnmastered ? "✓ Đang lọc: Chỉ từ chưa thuộc" : "Lọc: Chỉ ôn từ chưa thuộc"}
        </button>
      </div>

      {!speechReady && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          Trình duyệt hiện tại không hỗ trợ phát âm Web Speech API. Bạn hãy mở bằng Chrome hoặc Edge để nghe phát âm nhé.
        </div>
      )}

      {/* Topic filters (horizontal swipe strip on mobile, wrap on desktop) */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
        <button
          type="button"
          onClick={() => handleSelectTopic("all")}
          className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
            selectedTopic === "all"
              ? "bg-indigo-600 text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
          }`}
        >
          Tất cả ({VOCAB_ITEMS.length})
        </button>
        {VOCAB_TOPICS.map((topic) => {
          const count = VOCAB_ITEMS.filter((i) => i.topicId === topic.id).length;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => handleSelectTopic(topic.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedTopic === topic.id
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
              }`}
            >
              {topic.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Empty state if all mastered in filter */}
      {filteredItems.length === 0 ? (
        <div className="mx-auto max-w-xl rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
          <p className="text-2xl">🎉</p>
          <h2 className="mt-2 text-lg font-bold text-emerald-900">
            Bạn đã thuộc hết từ trong chủ đề này!
          </h2>
          <p className="mt-1 text-sm text-emerald-800">
            Tắt bộ lọc &ldquo;Chỉ ôn từ chưa thuộc&rdquo; hoặc chọn chủ đề khác để học tiếp nhé.
          </p>
          <button
            type="button"
            onClick={() => setOnlyUnmastered(false)}
            className="mt-4 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            Hiện lại tất cả từ
          </button>
        </div>
      ) : (
        currentCard && (
          <div className="mx-auto max-w-2xl space-y-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>
                Thẻ {safeIndex + 1} / {filteredItems.length}
              </span>
              <span className="text-emerald-700">
                Đã thuộc: {masteredInCurrentFilter} / {filteredItems.length} từ
              </span>
            </div>

            {studyMode === "flashcard" ? (
              <div
                role="button"
                tabIndex={0}
                onClick={() => setIsFlipped((prev) => !prev)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setIsFlipped((prev) => !prev);
                }}
                className="flex min-h-[300px] cursor-pointer flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-indigo-300 hover:shadow-md sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    {isFlipped ? "Mặt sau • Nghĩa & Ví dụ" : "Mặt trước • Từ vựng"}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => handleToggleMastered(currentCard.id, e)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      masteredIds.includes(currentCard.id)
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    {masteredIds.includes(currentCard.id) ? "✓ Đã thuộc" : "Đánh dấu đã thuộc"}
                  </button>
                </div>

                {!isFlipped ? (
                  <div className="my-8 text-center">
                    <p className="text-xs font-medium uppercase tracking-wider text-indigo-600">
                      {currentCard.partOfSpeech}
                    </p>
                    <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                      {currentCard.word}
                    </h2>
                    <p className="mt-2 font-mono text-base text-slate-500">
                      {currentCard.phonetic}
                    </p>

                    <button
                      type="button"
                      onClick={(e) => handleSpeak(currentCard.word, e)}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-5 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
                    >
                      🔊 Nghe phát âm
                    </button>
                  </div>
                ) : (
                  <div className="my-6 space-y-5 text-center">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {currentCard.word} • <span className="font-mono">{currentCard.phonetic}</span>
                      </p>
                      <h2 className="mt-1 text-3xl font-bold text-indigo-700">
                        {currentCard.meaning}
                      </h2>
                    </div>

                    <div className="rounded-2xl bg-slate-50 p-4 text-left">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            “{currentCard.exampleEn}”
                          </p>
                          <p className="mt-1 text-sm text-slate-600">
                            {currentCard.exampleVi}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => handleSpeak(currentCard.exampleEn, e)}
                          className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs ring-1 ring-slate-200 transition hover:bg-indigo-50"
                        >
                          🔊 Đọc câu
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <p className="text-center text-xs text-slate-400">
                  Bấm vào thẻ (hoặc Space) để lật • Phím ← / → để chuyển thẻ
                </p>
              </div>
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                    🎧 Nghe & Gõ lại từ tiếng Anh
                  </span>
                  <span className="text-xs text-slate-500">
                    {currentCard.partOfSpeech}
                  </span>
                </div>

                <div className="my-6 text-center">
                  <p className="text-sm text-slate-500">Gợi ý nghĩa tiếng Việt:</p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    {currentCard.meaning}
                  </h2>

                  <button
                    type="button"
                    onClick={() => handleSpeak(currentCard.word)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    🔊 Bấm để nghe từ
                  </button>
                </div>

                <form onSubmit={handleCheckDictation} className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={dictationInput}
                      onChange={(e) => {
                        setDictationInput(e.target.value);
                        if (dictationResult !== "idle") setDictationResult("idle");
                      }}
                      placeholder="Gõ từ tiếng Anh bạn nghe được..."
                      className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                    >
                      Kiểm tra
                    </button>
                  </div>

                  {dictationResult === "correct" && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-900">
                      <strong>✓ Chính xác!</strong> {currentCard.word}{" "}
                      <span className="font-mono text-xs">{currentCard.phonetic}</span> — “
                      {currentCard.exampleEn}”
                    </div>
                  )}

                  {dictationResult === "wrong" && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900">
                      <strong>✗ Chưa đúng.</strong> Đáp án đúng là:{" "}
                      <strong className="underline">{currentCard.word}</strong>{" "}
                      <span className="font-mono text-xs">{currentCard.phonetic}</span>
                    </div>
                  )}
                </form>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handlePrev}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                ← Thẻ trước
              </button>

              {studyMode === "flashcard" && (
                <button
                  type="button"
                  onClick={() => setIsFlipped((prev) => !prev)}
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  {isFlipped ? "Xem lại từ" : "Lật xem nghĩa"}
                </button>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Thẻ tiếp →
              </button>
            </div>
          </div>
        )
      )}

      {/* Quick vocabulary list */}
      <section className="pt-4">
        <h2 className="mb-3 text-base font-bold text-slate-900">
          Danh sách từ trong bộ lọc ({filteredItems.length} từ)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {filteredItems.map((item, idx) => {
            const isMastered = masteredIds.includes(item.id);
            const isActive = idx === safeIndex;
            return (
              <div
                key={item.id}
                onClick={() => {
                  setCurrentIndex(idx);
                  resetCardState();
                }}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 transition ${
                  isActive
                    ? "border-indigo-400 bg-indigo-50/40"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{item.word}</span>
                    <span className="font-mono text-xs text-slate-500">
                      {item.phonetic}
                    </span>
                    {isMastered && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                        Đã thuộc
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm text-slate-600">{item.meaning}</p>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleSpeak(item.word, e)}
                  className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                  title="Nghe phát âm"
                >
                  🔊
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
