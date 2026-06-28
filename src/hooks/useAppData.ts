// 앱 전체 상태를 한곳에서 관리하는 훅입니다.
// 화면(pages)은 이 훅이 주는 데이터와 동작만 사용하므로,
// 저장 방식이나 행동 생성 규칙이 바뀌어도 화면 코드는 거의 그대로 둘 수 있습니다.

import { useCallback, useEffect, useMemo, useState } from "react";
import type {
  DailyAction,
  EvidenceLog,
  ResetReason,
  UserProfile,
} from "../types";
import { storage } from "../lib/storage";
import { isInCurrentWeek, toDateKey } from "../lib/date";
import { uid } from "../lib/id";
import {
  adjustForReason,
  canReduceFurther,
  generateDailyAction,
  reduceFurther,
} from "../lib/actionGenerator";
import { buildDemoData } from "../data/demoData";

export function useAppData() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [todayAction, setTodayAction] = useState<DailyAction | null>(null);
  const [evidence, setEvidence] = useState<EvidenceLog[]>([]);
  const [loaded, setLoaded] = useState(false);

  const todayKey = toDateKey();

  // 최초 1회: 저장된 데이터를 불러옵니다.
  useEffect(() => {
    const p = storage.getProfile();
    setProfile(p);
    setEvidence(storage.getEvidence());
    if (p) {
      let action = storage.getActionByDate(todayKey);
      if (!action) {
        action = generateDailyAction(p, todayKey);
        storage.saveAction(action);
      }
      setTodayAction(action);
    }
    setLoaded(true);
  }, [todayKey]);

  /** 온보딩/90일의 나 화면에서 여정을 시작합니다. */
  const startJourney = useCallback(
    (draft: Omit<UserProfile, "startedAt">) => {
      const full: UserProfile = {
        ...draft,
        startedAt: new Date().toISOString(),
      };
      storage.saveProfile(full);
      const action = generateDailyAction(full, todayKey);
      storage.saveAction(action);
      setProfile(full);
      setTodayAction(action);
    },
    [todayKey],
  );

  /** "90일의 나" 화면에서 문장을 수정합니다. */
  const updateStatements = useCallback(
    (next: Pick<UserProfile, "futureSelfStatement" | "commitmentStatement">) => {
      setProfile((prev) => {
        if (!prev) return prev;
        const updated = { ...prev, ...next };
        storage.saveProfile(updated);
        return updated;
      });
    },
    [],
  );

  /** "완료했어요": 증거를 남기고 오늘 행동을 완료 상태로 바꿉니다. */
  const completeToday = useCallback(() => {
    if (!todayAction || todayAction.status === "completed") return;
    const completed: DailyAction = { ...todayAction, status: "completed" };
    const log: EvidenceLog = {
      id: uid("ev"),
      date: completed.date,
      actionTitle: completed.title,
      estimatedMinutes: completed.estimatedMinutes,
      completedAt: new Date().toISOString(),
    };
    storage.saveAction(completed);
    storage.addEvidence(log);
    setTodayAction(completed);
    setEvidence((prev) => [...prev, log]);
  }, [todayAction]);

  /** "오늘은 어려워요": 이유에 맞춰 행동을 더 작게 다시 설계합니다. */
  const applyReset = useCallback(
    (reason: ResetReason) => {
      if (!profile || !todayAction) return;
      const adjusted = adjustForReason(profile, todayAction, reason);
      storage.saveAction(adjusted);
      setTodayAction(adjusted);
    },
    [profile, todayAction],
  );

  /** "조금 더 줄여주세요": 한 단계 더 작은 행동으로 바꿉니다. */
  const reduceToday = useCallback(() => {
    if (!profile || !todayAction) return;
    if (!canReduceFurther(todayAction)) return;
    const reduced = reduceFurther(profile, todayAction);
    storage.saveAction(reduced);
    setTodayAction(reduced);
  }, [profile, todayAction]);

  /** 개발용: 데모 데이터를 불러옵니다. */
  const loadDemo = useCallback(() => {
    const demo = buildDemoData();
    storage.hydrate(demo);
    setProfile(demo.profile);
    setEvidence(demo.evidence);
    setTodayAction(demo.actions[todayKey] ?? null);
  }, [todayKey]);

  /** 개발용: 모든 데이터를 초기화합니다. */
  const resetAll = useCallback(() => {
    storage.clearAll();
    setProfile(null);
    setTodayAction(null);
    setEvidence([]);
  }, []);

  const weeklyEvidence = useMemo(
    () => evidence.filter((e) => isInCurrentWeek(e.date)),
    [evidence],
  );

  return {
    loaded,
    profile,
    todayAction,
    evidence,
    weeklyEvidence,
    weeklyCount: weeklyEvidence.length,
    canReduce: todayAction ? canReduceFurther(todayAction) : false,
    startJourney,
    updateStatements,
    completeToday,
    applyReset,
    reduceToday,
    loadDemo,
    resetAll,
  };
}

export type AppData = ReturnType<typeof useAppData>;
