// 앱 전역에서 공유하는 데이터 타입 정의입니다.
// 데이터 구조와 화면을 분리해 두어, 이후 LLM API나 Supabase로 교체하기 쉽도록 합니다.

export type GoalType = "study" | "project" | "fitness" | "custom";

export type AvailableMinutes = 5 | 10 | 20 | 40;

export type CommonObstacle =
  | "no_time"
  | "tired"
  | "unclear"
  | "too_big"
  | "missed_days";

/** "오늘은 어려워요"에서 고를 수 있는 이유. 온보딩 장애물과 달리 "하기 싫어요"가 추가됩니다. */
export type ResetReason =
  | "no_time"
  | "tired"
  | "unclear"
  | "dont_want"
  | "missed_days";

export type UserProfile = {
  goalType: GoalType;
  customGoal?: string;
  availableMinutes: AvailableMinutes;
  commonObstacle: CommonObstacle;
  futureSelfStatement: string;
  commitmentStatement: string;
  startedAt: string; // ISO 문자열
};

export type DailyActionStatus = "pending" | "completed" | "adjusted";

export type DailyAction = {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  description?: string;
  estimatedMinutes: number;
  status: DailyActionStatus;
  adjustmentReason?: ResetReason;
};

export type EvidenceLog = {
  id: string;
  date: string; // YYYY-MM-DD
  actionTitle: string;
  estimatedMinutes: number;
  completedAt: string; // ISO 문자열
};
