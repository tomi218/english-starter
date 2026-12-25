const GAME_STATE_KEY = "english_starter_duo_state_v1";

export interface DuoGameState {
  xp: number;
  streak: number;
  lastActiveDate: string; // YYYY-MM-DD
  completedUnits: string[];
}

const DEFAULT_STATE: DuoGameState = {
  xp: 0,
  streak: 0,
  lastActiveDate: "",
  completedUnits: [],
};

function todayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function yesterdayKey(): string {
  const dt = new Date(Date.now() - 86400000);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getDuoState(): DuoGameState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(GAME_STATE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as DuoGameState;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

export function recordUnitCompletion(unitId: string, earnedXp: number): DuoGameState {
  const state = getDuoState();
  const today = todayKey();
  let nextStreak = state.streak;

  if (state.lastActiveDate === today) {
    nextStreak = Math.max(1, state.streak);
  } else if (state.lastActiveDate === yesterdayKey()) {
    nextStreak = state.streak + 1;
  } else {
    nextStreak = 1;
  }

  const completedUnits = state.completedUnits.includes(unitId)
    ? state.completedUnits
    : [...state.completedUnits, unitId];

  const next: DuoGameState = {
    xp: state.xp + earnedXp,
    streak: nextStreak,
    lastActiveDate: today,
    completedUnits,
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(GAME_STATE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }
  return next;
}

// ==================== Zero-Dependency Web Audio SFX ====================

function playTone(freq: number, duration: number, type: OscillatorType = "sine", delay = 0) {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    gain.gain.setValueAtTime(0.12, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration);
  } catch {
    // Ignore audio context autoplay restrictions
  }
}

export function playCorrectSound(): void {
  playTone(587.33, 0.12, "sine", 0); // D5
  playTone(880, 0.18, "sine", 0.09); // A5
}

export function playWrongSound(): void {
  playTone(220, 0.16, "triangle", 0);
  playTone(175, 0.22, "triangle", 0.12);
}

export function playWinSound(): void {
  playTone(523.25, 0.12, "sine", 0);
  playTone(659.25, 0.12, "sine", 0.1);
  playTone(783.99, 0.14, "sine", 0.2);
  playTone(1046.5, 0.26, "sine", 0.32);
}
