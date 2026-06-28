// 온보딩 입력으로 "미래의 나" 문장과 현실적인 약속 문장을 만드는 규칙입니다.
// 사용자가 직접 수정할 수 있으므로, 여기서는 좋은 초안만 제공합니다.

import type { AvailableMinutes, GoalType, UserProfile } from "../types";

const GOAL_TITLES: Record<GoalType, string> = {
  study: "공부를 꾸준히 하는 사람",
  project: "내 프로젝트를 시작한 사람",
  fitness: "운동 루틴이 있는 사람",
  custom: "내가 정한 모습에 가까워지는 사람",
};

/** 90일 목표 문장(되고 싶은 모습). */
export function goalTitle(
  goalType: GoalType,
  customGoal?: string,
): string {
  if (goalType === "custom") return customGoal?.trim() || GOAL_TITLES.custom;
  return GOAL_TITLES[goalType];
}

/** "미래의 나" 한 줄 정체성 문장 초안. */
export function makeFutureSelfStatement(): string {
  return "나는 완벽한 사람이 아니라, 작은 실행을 멈추지 않는 사람이다.";
}

/** 하루 가능한 시간을 반영한 현실적인 약속 문장 초안. */
export function makeCommitmentStatement(minutes: AvailableMinutes): string {
  return `나는 하루 ${minutes}분, 할 수 있는 만큼만 꾸준히 한다.`;
}

/** 온보딩 결과로 프로필 초안을 구성합니다(startedAt 제외 항목 채움). */
export function buildProfileDraft(
  goalType: GoalType,
  customGoal: string | undefined,
  availableMinutes: AvailableMinutes,
  commonObstacle: UserProfile["commonObstacle"],
): Omit<UserProfile, "startedAt"> {
  return {
    goalType,
    customGoal: goalType === "custom" ? customGoal?.trim() : undefined,
    availableMinutes,
    commonObstacle,
    futureSelfStatement: makeFutureSelfStatement(),
    commitmentStatement: makeCommitmentStatement(availableMinutes),
  };
}
