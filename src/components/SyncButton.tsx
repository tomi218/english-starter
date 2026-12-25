"use client";

import { useEffect, useState } from "react";
import {
  getSavedSession,
  isCloudSyncConfigured,
  pullAndMergeProgress,
  signInWithEmail,
  signOutCloud,
  signUpWithEmail,
  SupaSession,
} from "@/lib/supabaseSync";

export default function SyncButton() {
  const [session, setSession] = useState<SupaSession | null>(null);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const configured = isCloudSyncConfigured();

  useEffect(() => {
    const saved = getSavedSession();
    setSession(saved);
    if (saved) {
      pullAndMergeProgress(saved).catch(() => {});
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) {
      setMsg("Vui lòng nhập email hợp lệ và mật khẩu ít nhất 6 ký tự.");
      return;
    }
    setBusy(true);
    setMsg("");
    try {
      const s =
        mode === "login"
          ? await signInWithEmail(email.trim(), password)
          : await signUpWithEmail(email.trim(), password);
      setSession(s);
      setOpen(false);
      window.location.reload();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Đăng nhập thất bại.");
    } finally {
      setBusy(false);
    }
  };

  const handleSyncNow = async () => {
    setBusy(true);
    try {
      await pullAndMergeProgress();
      setMsg("✓ Đã đồng bộ tiến độ mới nhất!");
      setTimeout(() => window.location.reload(), 600);
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = () => {
    signOutCloud();
    setSession(null);
    setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition sm:px-3 sm:text-xs ${
          session
            ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
            : "border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
        }`}
      >
        {session ? "☁️ Đã đồng bộ" : "☁️ Đồng bộ máy"}
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-900">
                ☁️ Đồng bộ Máy tính ↔ Điện thoại
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-sm font-bold text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            {!configured ? (
              <div className="mt-4 space-y-2 rounded-2xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
                <p className="font-bold">Chưa kết nối Supabase Cloud</p>
                <p>
                  Hiện tiến độ vẫn tự lưu trên máy này. Để tự động đồng bộ sang
                  điện thoại, chỉ cần điền <code>NEXT_PUBLIC_SUPABASE_URL</code>{" "}
                  và <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> trên Vercel.
                </p>
              </div>
            ) : session ? (
              <div className="mt-4 space-y-4">
                <div className="rounded-2xl bg-emerald-50 p-4 text-xs text-emerald-900">
                  <p className="font-bold">✓ Đang đồng bộ tự động</p>
                  <p className="mt-1 truncate text-emerald-700">{session.user.email}</p>
                </div>
                {msg && <p className="text-xs font-semibold text-emerald-700">{msg}</p>}
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleSyncNow}
                    className="flex-1 rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
                  >
                    {busy ? "Đang đồng bộ..." : "🔄 Đồng bộ ngay"}
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                  >
                    Đăng xuất
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <p className="text-xs text-slate-500">
                  Đăng nhập cùng 1 email trên máy tính &amp; điện thoại để tự động giữ nguyên chặng, XP, Streak và từ đã thuộc.
                </p>

                <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      setMode("login");
                      setMsg("");
                    }}
                    className={`rounded-lg py-1.5 ${
                      mode === "login" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500"
                    }`}
                  >
                    Đăng nhập
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("signup");
                      setMsg("");
                    }}
                    className={`rounded-lg py-1.5 ${
                      mode === "signup" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500"
                    }`}
                  >
                    Tạo tài khoản
                  </button>
                </div>

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email của bạn"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mật khẩu (tối thiểu 6 ký tự)"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                />

                {msg && <p className="text-xs font-semibold text-rose-600">{msg}</p>}

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                  {busy
                    ? "Đang xử lý..."
                    : mode === "login"
                      ? "Đăng nhập & Đồng bộ"
                      : "Đăng ký miễn phí"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
