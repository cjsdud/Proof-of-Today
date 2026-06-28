import { CalendarCheck, Mail, TrendingUp } from "lucide-react";
import type { EvidenceLog, UserProfile } from "../types";

type Props = {
  profile: UserProfile;
  weeklyEvidence: EvidenceLog[];
  weeklyCount: number;
};

/** 증거 개수에 따라 담담한 다음 주 방향을 제안합니다(죄책감 없는 표현). */
function nextWeekHint(count: number): string {
  if (count === 0)
    return "다음 주엔 딱 한 번이라도 닿아보는 걸 목표로 해요. 작게 시작할게요.";
  if (count <= 2)
    return "다음 주엔 행동을 조금 더 작게 만들어, 더 자주 닿을 수 있게 해볼게요.";
  if (count <= 4)
    return "지금 리듬이 좋아요. 다음 주도 같은 크기로 이어가 볼게요.";
  return "원한다면 다음 주엔 한 단계만 늘려봐도 좋아요. 무리하지 않는 선에서요.";
}

/** 요일 라벨. */
function weekday(dateKey: string): string {
  const d = new Date(dateKey + "T00:00:00");
  return ["일", "월", "화", "수", "목", "금", "토"][d.getDay()];
}

export default function WeeklyEvidence({
  profile,
  weeklyEvidence,
  weeklyCount,
}: Props) {
  const sorted = [...weeklyEvidence].sort((a, b) =>
    a.date < b.date ? -1 : 1,
  );

  return (
    <div className="flex flex-1 flex-col px-5 pb-8 pt-[max(24px,env(safe-area-inset-top))]">
      <div className="pt-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/[0.06] px-3 py-1 text-[12px] font-medium text-ink">
          <CalendarCheck size={13} />
          이번 주의 증거
        </span>
        <p className="mt-4 text-[15px] text-muted">이번 주 남긴 증거</p>
        <p className="text-[40px] font-bold leading-none text-ink">
          {weeklyCount}
          <span className="ml-1 text-[18px] font-semibold text-muted">개</span>
        </p>
      </div>

      {/* 증명한 정체성 문장 */}
      <div className="mt-6 rounded-card bg-ink px-5 py-5 text-white">
        <p className="text-[12px] text-leaf">내가 증명하고 있는 문장</p>
        <p className="mt-1.5 whitespace-pre-line text-[16px] font-semibold leading-relaxed">
          {profile.futureSelfStatement}
        </p>
      </div>

      {/* 완료한 행동 리스트 */}
      <div className="mt-6">
        <p className="mb-2 text-[13px] font-semibold text-muted">
          이번 주 완료한 행동
        </p>
        {sorted.length === 0 ? (
          <div className="rounded-card border border-dashed border-ink/15 bg-white/60 px-4 py-8 text-center">
            <p className="text-[14px] leading-relaxed text-muted">
              아직 이번 주 증거가 없어요.
              <br />
              오늘 한 가지만 남겨도 여기에 쌓입니다.
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            {sorted.map((e) => (
              <li
                key={e.id}
                className="flex items-center gap-3 rounded-card bg-white px-4 py-3 ring-1 ring-ink/[0.04]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-leaf/25 text-[12px] font-bold text-ink">
                  {weekday(e.date)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-medium text-ink">
                    {e.actionTitle}
                  </p>
                  <p className="text-[12px] text-muted">{e.estimatedMinutes}분</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 다음 주 조정 방향 */}
      <div className="mt-6 flex items-start gap-3 rounded-card bg-white px-4 py-4 ring-1 ring-ink/[0.04]">
        <TrendingUp size={18} className="mt-0.5 shrink-0 text-ink" />
        <div>
          <p className="text-[13px] font-semibold text-ink">다음 주 방향</p>
          <p className="mt-1 text-[14px] leading-relaxed text-muted">
            {nextWeekHint(weeklyCount)}
          </p>
        </div>
      </div>

      {/* 미래의 나가 보내는 편지 */}
      <div className="mt-4 rounded-card border border-leaf/40 bg-leaf/[0.12] px-5 py-5">
        <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
          <Mail size={14} />
          미래의 내가 보내는 편지
        </p>
        <p className="mt-2 text-[14px] leading-relaxed text-ink/90">
          이번 주, 완벽하진 않았지만 멈추지 않았어요. 계획을 줄여서라도 다시
          시작한 것이 90일 뒤의 나를 만드는 증거입니다.
        </p>
      </div>
    </div>
  );
}
