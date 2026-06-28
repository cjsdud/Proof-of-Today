import { Check, Clock } from "lucide-react";
import Button from "../components/Button";
import { dayNumber } from "../lib/date";
import type { DailyAction, UserProfile } from "../types";

type Props = {
  profile: UserProfile;
  action: DailyAction | null;
  weeklyCount: number;
  onComplete: () => void;
  onOpenReset: () => void;
};

const DONE_MESSAGES = [
  "오늘의 증거가 남았어요.",
  "작아도, 미래의 나에게는 분명한 기록입니다.",
  "멈추지 않은 하루였어요.",
];

export default function Today({
  profile,
  action,
  weeklyCount,
  onComplete,
  onOpenReset,
}: Props) {
  const day = dayNumber(profile.startedAt);
  const done = action?.status === "completed";
  const message =
    DONE_MESSAGES[(day - 1) % DONE_MESSAGES.length] ?? DONE_MESSAGES[0];

  return (
    <div className="flex flex-1 flex-col px-5 pb-6 pt-[max(24px,env(safe-area-inset-top))]">
      {/* 머리글 */}
      <div className="pt-4">
        <p className="text-[13px] font-medium text-muted">
          90일 중 <span className="text-ink">{day}일째</span>
        </p>
        <p className="mt-2 whitespace-pre-line text-[17px] font-semibold leading-relaxed text-ink">
          {profile.futureSelfStatement}
        </p>
      </div>

      {/* 오늘의 한 행동 */}
      <div className="mt-7 flex-1">
        {done ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-leaf/25">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-leaf">
                <Check size={24} className="text-ink" strokeWidth={2.6} />
              </div>
            </div>
            <p className="mt-5 text-[18px] font-semibold text-ink">{message}</p>
            <p className="mt-2 max-w-[260px] text-[14px] leading-relaxed text-muted">
              내일 또 한 가지를 함께 찾을게요. 오늘은 여기까지면 충분해요.
            </p>
          </div>
        ) : (
          <div>
            <p className="text-[13px] font-medium text-muted">오늘의 한 행동</p>
            <div className="mt-3 rounded-card bg-white p-5 shadow-soft ring-1 ring-ink/[0.04]">
              <p className="text-[20px] font-bold leading-snug text-ink">
                {action?.title}
              </p>
              {action?.description && (
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  {action.description}
                </p>
              )}
              <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 text-[13px] text-muted">
                <Clock size={14} />
                예상 시간 {action?.estimatedMinutes}분
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 이번 주 증거 */}
      <p className="py-4 text-center text-[13px] text-muted">
        이번 주 남긴 증거{" "}
        <span className="font-semibold text-ink">{weeklyCount}개</span>
      </p>

      {/* 액션 버튼 */}
      {!done && (
        <div className="space-y-2.5">
          <Button fullWidth onClick={onComplete}>
            완료했어요
          </Button>
          <Button variant="ghost" fullWidth onClick={onOpenReset}>
            오늘은 어려워요
          </Button>
        </div>
      )}
    </div>
  );
}
