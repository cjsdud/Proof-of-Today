// 개발 환경에서 "데모 데이터 불러오기" 버튼이 사용하는 샘플 데이터입니다.
// 다양한 상태(완료 기록 누적)를 한 번에 확인할 수 있게 구성했습니다.

import type { DailyAction, EvidenceLog, UserProfile } from "../types";
import { toDateKey } from "../lib/date";
import { uid } from "./../lib/id";

export function buildDemoData(now: Date = new Date()): {
  profile: UserProfile;
  actions: Record<string, DailyAction>;
  evidence: EvidenceLog[];
} {
  // 12일 전 시작했다고 가정합니다.
  const start = new Date(now);
  start.setDate(now.getDate() - 12);

  const profile: UserProfile = {
    goalType: "study",
    availableMinutes: 20,
    commonObstacle: "too_big",
    futureSelfStatement: "나는 완벽한 사람이 아니라, 작은 실행을 멈추지 않는 사람이다.",
    commitmentStatement: "나는 하루 20분, 할 수 있는 만큼만 꾸준히 한다.",
    startedAt: start.toISOString(),
  };

  // 이번 주 안에서 며칠 치 증거를 남겨 둡니다.
  const evidence: EvidenceLog[] = [];
  const offsets = [0, 1, 3]; // 오늘, 어제, 3일 전
  for (const off of offsets) {
    const d = new Date(now);
    d.setDate(now.getDate() - off);
    evidence.push({
      id: uid("ev"),
      date: toDateKey(d),
      actionTitle: "기출 5문제를 풀고 틀린 이유를 한 줄 적기",
      estimatedMinutes: 20,
      completedAt: d.toISOString(),
    });
  }

  // 오늘 행동은 이미 완료된 상태로 둡니다.
  const todayKey = toDateKey(now);
  const actions: Record<string, DailyAction> = {
    [todayKey]: {
      id: uid("act"),
      date: todayKey,
      title: "기출 5문제를 풀고 틀린 이유를 한 줄 적기",
      estimatedMinutes: 20,
      status: "completed",
    },
  };

  return { profile, actions, evidence };
}
