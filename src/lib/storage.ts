// localStorage 접근을 한곳으로 모은 저장소 계층입니다.
// 이후 Supabase 등 원격 저장소로 바꿀 때 이 파일만 교체하면 되도록 분리했습니다.

import type { DailyAction, EvidenceLog, UserProfile } from "../types";

const KEYS = {
  profile: "pot.profile",
  actions: "pot.actions", // 날짜키 → DailyAction
  evidence: "pot.evidence", // EvidenceLog[]
} as const;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // 저장 실패(시크릿 모드 등)는 조용히 무시합니다.
  }
}

export const storage = {
  // --- 프로필 ---
  getProfile(): UserProfile | null {
    return read<UserProfile | null>(KEYS.profile, null);
  },
  saveProfile(profile: UserProfile): void {
    write(KEYS.profile, profile);
  },

  // --- 오늘의 행동(날짜별) ---
  getActions(): Record<string, DailyAction> {
    return read<Record<string, DailyAction>>(KEYS.actions, {});
  },
  getActionByDate(dateKey: string): DailyAction | null {
    return this.getActions()[dateKey] ?? null;
  },
  saveAction(action: DailyAction): void {
    const all = this.getActions();
    all[action.date] = action;
    write(KEYS.actions, all);
  },

  // --- 증거 기록 ---
  getEvidence(): EvidenceLog[] {
    return read<EvidenceLog[]>(KEYS.evidence, []);
  },
  addEvidence(entry: EvidenceLog): void {
    const all = this.getEvidence();
    all.push(entry);
    write(KEYS.evidence, all);
  },
  setEvidence(entries: EvidenceLog[]): void {
    write(KEYS.evidence, entries);
  },

  // --- 전체 초기화 / 일괄 저장(데모용) ---
  clearAll(): void {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  },
  hydrate(data: {
    profile: UserProfile;
    actions: Record<string, DailyAction>;
    evidence: EvidenceLog[];
  }): void {
    write(KEYS.profile, data.profile);
    write(KEYS.actions, data.actions);
    write(KEYS.evidence, data.evidence);
  },
};
