// 온보딩과 리셋 화면에서 사용하는 선택지 정의입니다.

import type {
  AvailableMinutes,
  CommonObstacle,
  GoalType,
  ResetReason,
} from "../types";

// "포트폴리오"와 "내 프로젝트"는 모두 project 규칙을 사용하되,
// 화면 노출 문구는 그대로 유지하기 위해 별도 라벨(key)로 구분합니다.
export const GOAL_CHOICES: { key: string; value: GoalType; label: string }[] = [
  { key: "study", value: "study", label: "공부를 꾸준히 하는 사람" },
  { key: "portfolio", value: "project", label: "포트폴리오를 만든 사람" },
  { key: "fitness", value: "fitness", label: "운동 루틴이 있는 사람" },
  { key: "project", value: "project", label: "내 프로젝트를 시작한 사람" },
  { key: "custom", value: "custom", label: "직접 입력하기" },
];

export const MINUTE_OPTIONS: { value: AvailableMinutes; label: string }[] = [
  { value: 5, label: "5분" },
  { value: 10, label: "10분" },
  { value: 20, label: "20분" },
  { value: 40, label: "40분 이상" },
];

export const OBSTACLE_OPTIONS: { value: CommonObstacle; label: string }[] = [
  { value: "no_time", label: "시간이 없음" },
  { value: "tired", label: "너무 피곤함" },
  { value: "unclear", label: "무엇부터 해야 할지 모름" },
  { value: "too_big", label: "계획이 너무 큼" },
  { value: "missed_days", label: "며칠 못 하면 포기함" },
];

export const RESET_OPTIONS: { value: ResetReason; label: string }[] = [
  { value: "no_time", label: "시간이 없어요" },
  { value: "tired", label: "너무 피곤해요" },
  { value: "unclear", label: "무엇부터 해야 할지 모르겠어요" },
  { value: "dont_want", label: "하기 싫어요" },
  { value: "missed_days", label: "며칠을 놓쳤어요" },
];
