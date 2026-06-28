// 오늘의 행동을 만드는 결정론적(deterministic) 규칙 엔진입니다.
// AI처럼 보이지만 실제로는 명확한 규칙으로 동작하며,
// 이후 LLM API로 이 파일의 함수만 교체할 수 있도록 입력/출력을 단순하게 유지합니다.

import type {
  AvailableMinutes,
  DailyAction,
  ResetReason,
  UserProfile,
} from "../types";
import { uid } from "./id";

export type ActionTemplate = {
  title: string;
  description?: string;
  estimatedMinutes: number;
};

/** 행동을 점점 더 작게 줄일 때 사용하는 시간 사다리(분). */
const LADDER = [40, 20, 10, 5, 3, 2, 1] as const;

/** 목표를 짧게 부르는 이름. custom은 사용자가 적은 목표를 그대로 사용합니다. */
function goalLabel(profile: UserProfile): string {
  if (profile.goalType === "custom") {
    return profile.customGoal?.trim() || "내 목표";
  }
  return { study: "공부", project: "프로젝트", fitness: "운동" }[profile.goalType];
}

/**
 * 목표 유형과 "주어진 시간(분)"에 맞는 행동 한 개를 만듭니다.
 * 시간이 작을수록 행동도 작아지도록 규칙으로 설계되어 있습니다.
 */
function scaledAction(profile: UserProfile, minutes: number): ActionTemplate {
  const g = goalLabel(profile);
  const t = (title: string, description?: string): ActionTemplate => ({
    title,
    description,
    estimatedMinutes: minutes,
  });

  switch (profile.goalType) {
    case "study":
      if (minutes >= 40) return t("기출 10문제를 풀고 오답을 정리하기");
      if (minutes >= 20) return t("기출 5문제를 풀고 틀린 이유를 한 줄 적기");
      if (minutes >= 10) return t("기출 3문제를 풀고 틀린 이유를 한 줄 적기");
      if (minutes >= 5) return t("기출 1문제를 풀고, 틀린 이유를 한 줄 적기");
      if (minutes >= 3) return t("어제 본 내용 중 한 가지만 다시 읽기");
      if (minutes >= 2) return t("문제집을 펴서 한 문제만 눈으로 읽기");
      return t("교재를 펴 두기");

    case "project":
      if (minutes >= 40) return t("작은 기능 하나를 끝까지 만들어 보기");
      if (minutes >= 20) return t("정한 기능의 첫 단계를 시작하기");
      if (minutes >= 10) return t("오늘 만들 가장 작은 기능 하나를 정하기");
      if (minutes >= 5) return t("프로젝트에서 해결할 문제를 한 문장으로 적기");
      if (minutes >= 3) return t("프로젝트를 열고 메모 한 줄 남기기");
      if (minutes >= 2) return t("에디터를 열고 파일 하나만 만들기");
      return t("프로젝트 폴더를 열어 두기");

    case "fitness":
      if (minutes >= 40) return t("전신 운동 30분 루틴 진행하기");
      if (minutes >= 20) return t("가벼운 운동 15분 하기 (스쿼트·플랭크)");
      if (minutes >= 10) return t("스트레칭 5분 후 스쿼트 10회 하기");
      if (minutes >= 5) return t("스트레칭 3분 하고 물 한 잔 마시기");
      if (minutes >= 3) return t("누워서 다리 스트레칭 가볍게 하기");
      if (minutes >= 2) return t("제자리에서 30초 가볍게 움직이기");
      return t("운동복으로 갈아입기");

    case "custom":
    default:
      if (minutes >= 40) return t(`${g}에 가까워지기 위해 한 가지를 끝내 보기`);
      if (minutes >= 20) return t(`${g}에 가까워지기 위해 다음 단계 하나 진행하기`);
      if (minutes >= 10) return t(`${g}에 가까워지기 위해 작은 한 걸음 정하기`);
      if (minutes >= 5) return t(`${g}에 가까워지기 위해 5분만 집중하기`);
      if (minutes >= 3) return t(`${g}에 대해 떠오르는 생각을 한 줄 적기`);
      if (minutes >= 2) return t(`${g}을(를) 위해 2분만 시작하기`);
      return t(`${g}을(를) 위해 1분만 자리에 앉기`);
  }
}

/** 사다리에서 한 단계 더 작은 시간을 찾습니다. */
function nextSmallerMinutes(minutes: number): number {
  const below = LADDER.filter((m) => m < minutes);
  return below.length > 0 ? below[0] : 1;
}

/** 온보딩 직후 또는 매일 처음 만드는 오늘의 행동을 생성합니다. */
export function generateDailyAction(
  profile: UserProfile,
  dateKey: string,
): DailyAction {
  const tmpl = scaledAction(profile, profile.availableMinutes as AvailableMinutes);
  return {
    id: uid("act"),
    date: dateKey,
    title: tmpl.title,
    description: tmpl.description,
    estimatedMinutes: tmpl.estimatedMinutes,
    status: "pending",
  };
}

/**
 * "오늘은 어려워요"에서 고른 이유에 따라 행동을 더 작게 다시 설계합니다.
 * 계획을 초기화하지 않고, 오늘 가능한 더 작은 행동 하나로 바꿔 줍니다.
 */
export function adjustForReason(
  profile: UserProfile,
  current: DailyAction,
  reason: ResetReason,
): DailyAction {
  const g = goalLabel(profile);
  let tmpl: ActionTemplate;

  switch (reason) {
    case "no_time":
      // 5분 행동으로 축소
      tmpl = scaledAction(profile, 5);
      break;
    case "tired":
      // 쉬운 회복 행동 또는 3분 행동
      tmpl = scaledAction(profile, 3);
      break;
    case "unclear":
      // 목표의 첫 단계만 제시
      tmpl = {
        title: `${g}의 첫 단계 하나만 적어 보기`,
        estimatedMinutes: 3,
      };
      break;
    case "dont_want":
      // 2분 안에 시작 가능한 행동으로 축소
      tmpl = scaledAction(profile, 2);
      break;
    case "missed_days":
      // 계획을 초기화하지 않고, "다시 시작하기" 행동 하나만 제시
      tmpl = {
        title: "가장 쉬운 것 하나로 다시 시작하기",
        description: "그동안의 기록은 그대로 남아 있어요.",
        estimatedMinutes: 5,
      };
      break;
  }

  return {
    ...current,
    title: tmpl.title,
    description: tmpl.description,
    estimatedMinutes: tmpl.estimatedMinutes,
    status: "adjusted",
    adjustmentReason: reason,
  };
}

/** "조금 더 줄여주세요"를 눌렀을 때, 한 단계 더 작은 행동으로 바꿉니다. */
export function reduceFurther(
  profile: UserProfile,
  current: DailyAction,
): DailyAction {
  const minutes = nextSmallerMinutes(current.estimatedMinutes);
  const tmpl = scaledAction(profile, minutes);
  return {
    ...current,
    title: tmpl.title,
    description: tmpl.description,
    estimatedMinutes: tmpl.estimatedMinutes,
    status: "adjusted",
  };
}

/** 더 줄일 수 있는 여지가 남아 있는지 확인합니다. */
export function canReduceFurther(current: DailyAction): boolean {
  return current.estimatedMinutes > 1;
}
