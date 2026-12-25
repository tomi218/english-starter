"use client";

import { useMemo, useState } from "react";
import { IPA_SOUNDS, IRREGULAR_VERBS, IpaSound } from "@/data/ipa";
import { Accent, speakEnglish } from "@/lib/speech";

export default function IpaPage() {
  const [activeTab, setActiveTab] = useState<"ipa" | "verbs">("ipa");
  const [ipaFilter, setIpaFilter] = useState<"all" | IpaSound["group"]>("all");
  const [selectedSound, setSelectedSound] = useState<IpaSound>(IPA_SOUNDS[0]);
  const [accent, setAccent] = useState<Accent>("en-US");
  const [slowMode, setSlowMode] = useState(false);
  const [verbQuery, setVerbQuery] = useState("");

  const filteredSounds = useMemo(() => {
    if (ipaFilter === "all") return IPA_SOUNDS;
    return IPA_SOUNDS.filter((s) => s.group === ipaFilter);
  }, [ipaFilter]);

  const filteredVerbs = useMemo(() => {
    const q = verbQuery.trim().toLowerCase();
    if (!q) return IRREGULAR_VERBS;
    return IRREGULAR_VERBS.filter(
      (v) =>
        v.v1.toLowerCase().includes(q) ||
        v.v2.toLowerCase().includes(q) ||
        v.v3.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q)
    );
  }, [verbQuery]);

  const speak = (text: string) => {
    speakEnglish(text, { accent, rate: slowMode ? 0.7 : 1 });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            Chặng A0 • Nền tảng phát âm & Động từ
          </span>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Bảng IPA 44 âm & Động từ bất quy tắc
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Học cách đọc mọi phiên âm trong từ điển và tra cứu nhanh 54 động từ bất quy tắc hay gặp nhất.
          </p>
        </div>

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
              US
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
              UK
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
            {slowMode ? "🐢 Chậm 0.7x" : "⚡ Chuẩn 1.0x"}
          </button>
        </div>
      </div>

      {/* Main mode switch */}
      <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1 text-sm font-semibold">
        <button
          type="button"
          onClick={() => setActiveTab("ipa")}
          className={`rounded-xl px-4 py-2 transition ${
            activeTab === "ipa"
              ? "bg-indigo-600 text-white"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Bảng IPA ({IPA_SOUNDS.length} âm)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("verbs")}
          className={`rounded-xl px-4 py-2 transition ${
            activeTab === "verbs"
              ? "bg-indigo-600 text-white"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Động từ bất quy tắc ({IRREGULAR_VERBS.length} từ)
        </button>
      </div>

      {activeTab === "ipa" ? (
        <div className="space-y-6">
          {/* IPA group filter */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "Tất cả (44 âm)" },
              { id: "monophthong", label: "Nguyên âm đơn (12)" },
              { id: "diphthong", label: "Nguyên âm đôi (8)" },
              { id: "consonant", label: "Phụ âm (24)" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setIpaFilter(tab.id as "all" | IpaSound["group"])}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  ipaFilter === tab.id
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
            {/* IPA Grid */}
            <div className="order-2 grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-2.5 lg:order-1">
              {filteredSounds.map((sound) => {
                const isSelected = sound.symbol === selectedSound.symbol;
                const badgeColor =
                  sound.group === "monophthong"
                    ? "text-indigo-700"
                    : sound.group === "diphthong"
                      ? "text-emerald-700"
                      : "text-slate-800";

                return (
                  <button
                    key={sound.symbol}
                    type="button"
                    onClick={() => {
                      setSelectedSound(sound);
                      speak(sound.examples[0].word);
                    }}
                    className={`flex flex-col items-center justify-center rounded-2xl border p-3 transition ${
                      isSelected
                        ? "border-indigo-500 bg-indigo-50 shadow-xs"
                        : "border-slate-200 bg-white hover:border-indigo-300"
                    }`}
                  >
                    <span className={`font-mono text-xl font-bold ${badgeColor}`}>
                      /{sound.symbol}/
                    </span>
                    <span className="mt-1 text-[11px] text-slate-500">
                      {sound.examples[0].word}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected sound detail (shown FIRST on mobile so tapping any sound updates right above!) */}
            <div className="order-1 h-fit rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:sticky lg:top-24 lg:order-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                {selectedSound.subGroup}
              </span>
              <div className="mt-3 flex items-center justify-between">
                <h2 className="font-mono text-4xl font-bold text-slate-900">
                  /{selectedSound.symbol}/
                </h2>
                <button
                  type="button"
                  onClick={() => speak(selectedSound.examples[0].word)}
                  className="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  🔊 Nghe mẫu
                </button>
              </div>

              <p className="mt-4 rounded-2xl bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">
                <strong className="text-slate-900">Cách đọc: </strong>
                {selectedSound.tipVi}
              </p>

              <div className="mt-4 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Từ ví dụ (bấm để nghe)
                </p>
                {selectedSound.examples.map((ex) => (
                  <button
                    key={ex.word}
                    type="button"
                    onClick={() => speak(ex.word)}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-left transition hover:border-indigo-300 hover:bg-indigo-50/40"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {ex.word}{" "}
                        <span className="font-mono text-xs font-normal text-slate-500">
                          {ex.phonetic}
                        </span>
                      </p>
                      <p className="text-xs text-slate-600">{ex.meaning}</p>
                    </div>
                    <span className="text-sm">🔊</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              type="text"
              value={verbQuery}
              onChange={(e) => setVerbQuery(e.target.value)}
              placeholder="Tìm động từ (VD: go, bought, ăn, viết...)"
              className="w-full max-w-md rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500"
            />
            <p className="text-xs text-slate-500">
              Hiển thị {filteredVerbs.length} / {IRREGULAR_VERBS.length} động từ • Bấm 🔊 để nghe đọc V1 → V2 → V3
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <th className="px-4 py-3">V1 (Nguyên mẫu)</th>
                  <th className="px-4 py-3">V2 (Quá khứ đơn)</th>
                  <th className="px-4 py-3">V3 (Phân từ 2)</th>
                  <th className="px-4 py-3">Nghĩa tiếng Việt</th>
                  <th className="px-4 py-3 text-right">Nghe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredVerbs.map((verb) => (
                  <tr key={verb.v1} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-bold text-slate-900">{verb.v1}</td>
                    <td className="px-4 py-3 font-semibold text-indigo-700">{verb.v2}</td>
                    <td className="px-4 py-3 font-semibold text-emerald-700">{verb.v3}</td>
                    <td className="px-4 py-3 text-slate-600">{verb.meaning}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          speak(
                            `${verb.v1}, ${verb.v2.split("/")[0].trim()}, ${verb.v3.split("/")[0].trim()}`
                          )
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-indigo-700 hover:bg-indigo-50"
                      >
                        🔊 Đọc
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
