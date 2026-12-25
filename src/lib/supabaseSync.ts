import { DuoGameState, getDuoState } from "@/lib/game";
import {
  getBestQuizScores,
  getDoneGrammarIds,
  getMasteredVocabIds,
} from "@/lib/storage";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SESSION_KEY = "english_starter_supa_session_v1";

export interface SupaSession {
  access_token: string;
  refresh_token: string;
  user: {
    id: string;
    email?: string;
  };
}

export function isCloudSyncConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export function getSavedSession(): SupaSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as SupaSession) : null;
  } catch {
    return null;
  }
}

function saveSession(session: SupaSession | null): void {
  if (typeof window === "undefined") return;
  if (!session) {
    window.localStorage.removeItem(SESSION_KEY);
  } else {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
}

export async function signInWithEmail(email: string, password: string): Promise<SupaSession> {
  if (!isCloudSyncConfigured()) {
    throw new Error("Chưa cấu hình Supabase trên server.");
  }
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY!,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error_description || data.msg || "Sai email hoặc mật khẩu.");
  }
  const session: SupaSession = {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    user: { id: data.user.id, email: data.user.email },
  };
  saveSession(session);
  await pullAndMergeProgress(session);
  return session;
}

export async function signUpWithEmail(email: string, password: string): Promise<SupaSession> {
  if (!isCloudSyncConfigured()) {
    throw new Error("Chưa cấu hình Supabase trên server.");
  }
  const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY!,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.msg || data.error_description || "Không thể đăng ký tài khoản.");
  }
  if (!data.access_token) {
    throw new Error("Đã tạo tài khoản! Vui lòng kiểm tra email xác nhận rồi đăng nhập lại.");
  }
  const session: SupaSession = {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    user: { id: data.user.id, email: data.user.email },
  };
  saveSession(session);
  await pushCurrentProgress(session);
  return session;
}

export function signOutCloud(): void {
  saveSession(null);
}

async function refreshIfNeeded(session: SupaSession): Promise<SupaSession | null> {
  if (!isCloudSyncConfigured()) return null;
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY!,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refresh_token: session.refresh_token }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const next: SupaSession = {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    user: { id: data.user.id, email: data.user.email },
  };
  saveSession(next);
  return next;
}

export async function pushCurrentProgress(explicitSession?: SupaSession): Promise<void> {
  if (!isCloudSyncConfigured() || typeof window === "undefined") return;
  const session = explicitSession ?? getSavedSession();
  if (!session) return;

  const payload = {
    user_id: session.user.id,
    mastered_vocab: getMasteredVocabIds(),
    done_grammar: getDoneGrammarIds(),
    quiz_scores: getBestQuizScores(),
    duo_state: getDuoState(),
    updated_at: new Date().toISOString(),
  };

  const send = (tok: string) =>
    fetch(`${SUPABASE_URL}/rest/v1/user_progress`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_ANON_KEY!,
        Authorization: `Bearer ${tok}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates",
      },
      body: JSON.stringify(payload),
    });

  let res = await send(session.access_token);
  if (res.status === 401) {
    const refreshed = await refreshIfNeeded(session);
    if (refreshed) await send(refreshed.access_token);
  }
}

export async function pullAndMergeProgress(explicitSession?: SupaSession): Promise<boolean> {
  if (!isCloudSyncConfigured() || typeof window === "undefined") return false;
  let session = explicitSession ?? getSavedSession();
  if (!session) return false;

  const fetchRow = (tok: string, uid: string) =>
    fetch(`${SUPABASE_URL}/rest/v1/user_progress?user_id=eq.${encodeURIComponent(uid)}&select=*`, {
      headers: {
        apikey: SUPABASE_ANON_KEY!,
        Authorization: `Bearer ${tok}`,
      },
      cache: "no-store",
    });

  let res = await fetchRow(session.access_token, session.user.id);
  if (res.status === 401) {
    const refreshed = await refreshIfNeeded(session);
    if (!refreshed) return false;
    session = refreshed;
    res = await fetchRow(session.access_token, session.user.id);
  }
  if (!res.ok) return false;

  const rows = (await res.json()) as Array<{
    mastered_vocab?: string[];
    done_grammar?: string[];
    quiz_scores?: Record<string, number>;
    duo_state?: DuoGameState;
  }>;

  if (rows.length === 0) {
    await pushCurrentProgress(session);
    return true;
  }

  const remote = rows[0];
  const mergedVocab = Array.from(new Set([...getMasteredVocabIds(), ...(remote.mastered_vocab ?? [])]));
  const mergedGrammar = Array.from(new Set([...getDoneGrammarIds(), ...(remote.done_grammar ?? [])]));

  const localScores = getBestQuizScores();
  const mergedScores: Record<string, number> = { ...localScores };
  for (const [k, v] of Object.entries(remote.quiz_scores ?? {})) {
    mergedScores[k] = Math.max(mergedScores[k] ?? 0, v);
  }

  const localDuo = getDuoState();
  const remoteDuo = remote.duo_state ?? { xp: 0, streak: 0, lastActiveDate: "", completedUnits: [] };
  const mergedDuo: DuoGameState = {
    xp: Math.max(localDuo.xp, remoteDuo.xp ?? 0),
    streak: Math.max(localDuo.streak, remoteDuo.streak ?? 0),
    lastActiveDate:
      localDuo.lastActiveDate >= (remoteDuo.lastActiveDate ?? "")
        ? localDuo.lastActiveDate
        : remoteDuo.lastActiveDate,
    completedUnits: Array.from(
      new Set([...localDuo.completedUnits, ...(remoteDuo.completedUnits ?? [])])
    ),
  };

  window.localStorage.setItem("english_starter_mastered_vocab", JSON.stringify(mergedVocab));
  window.localStorage.setItem("english_starter_done_grammar", JSON.stringify(mergedGrammar));
  window.localStorage.setItem("english_starter_quiz_scores", JSON.stringify(mergedScores));
  window.localStorage.setItem("english_starter_duo_state_v1", JSON.stringify(mergedDuo));

  await pushCurrentProgress(session);
  return true;
}
