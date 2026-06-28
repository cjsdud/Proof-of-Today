import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Button from "../components/Button";
import OptionButton from "../components/OptionButton";
import {
  GOAL_CHOICES,
  MINUTE_OPTIONS,
  OBSTACLE_OPTIONS,
} from "../data/onboardingOptions";
import { buildProfileDraft } from "../lib/futureSelf";
import type {
  AvailableMinutes,
  CommonObstacle,
  GoalType,
  UserProfile,
} from "../types";

type Props = {
  onComplete: (draft: Omit<UserProfile, "startedAt">) => void;
};

const STEP_TITLES = [
  "90일 뒤, 어떤 사람이 되고 싶나요?",
  "하루에 현실적으로 가능한 시간은?",
  "가장 자주 무너지는 이유는?",
];

export default function Onboarding({ onComplete }: Props) {
  const [step, setStep] = useState(0);

  const [goalKey, setGoalKey] = useState<string | null>(null);
  const [goalValue, setGoalValue] = useState<GoalType | null>(null);
  const [customGoal, setCustomGoal] = useState("");
  const [minutes, setMinutes] = useState<AvailableMinutes | null>(null);
  const [obstacle, setObstacle] = useState<CommonObstacle | null>(null);

  const isCustom = goalValue === "custom";
  const goalReady =
    goalValue !== null && (!isCustom || customGoal.trim().length > 0);

  const canNext =
    (step === 0 && goalReady) ||
    (step === 1 && minutes !== null) ||
    (step === 2 && obstacle !== null);

  const handleNext = () => {
    if (step < 2) {
      setStep((s) => s + 1);
      return;
    }
    if (goalValue && minutes && obstacle) {
      onComplete(
        buildProfileDraft(
          goalValue,
          isCustom ? customGoal : undefined,
          minutes,
          obstacle,
        ),
      );
    }
  };

  return (
    <div className="flex min-h-[100dvh] flex-col px-5 pb-6 pt-[max(20px,env(safe-area-inset-top))] sm:min-h-[780px]">
      {/* 진행 표시 */}
      <div className="flex items-center gap-3 pb-8 pt-2">
        {step > 0 ? (
          <button
            onClick={() => setStep((s) => s - 1)}
            aria-label="이전"
            className="-ml-1 flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-ink/[0.04]"
          >
            <ArrowLeft size={20} />
          </button>
        ) : (
          <div className="h-9 w-9" />
        )}
        <div className="flex flex-1 gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i <= step ? "bg-ink" : "bg-ink/10"
              }`}
            />
          ))}
        </div>
      </div>

      <h1 className="text-[22px] font-bold leading-snug text-ink">
        {STEP_TITLES[step]}
      </h1>
      <p className="mt-2 text-[14px] leading-relaxed text-muted">
        정답은 없어요. 지금의 나에게 맞는 걸 고르면 됩니다.
      </p>

      <div className="mt-7 flex-1 space-y-2.5">
        {step === 0 &&
          GOAL_CHOICES.map((o) => (
            <div key={o.key}>
              <OptionButton
                label={o.label}
                selected={goalKey === o.key}
                onClick={() => {
                  setGoalKey(o.key);
                  setGoalValue(o.value);
                }}
              />
              {o.value === "custom" && goalKey === "custom" && (
                <input
                  autoFocus
                  value={customGoal}
                  onChange={(e) => setCustomGoal(e.target.value)}
                  placeholder="예: 글을 매일 쓰는 사람"
                  maxLength={40}
                  className="mt-2.5 w-full rounded-card border border-ink/15 bg-white px-4 py-3 text-[15px] text-ink outline-none placeholder:text-muted/70 focus:border-ink"
                />
              )}
            </div>
          ))}

        {step === 1 &&
          MINUTE_OPTIONS.map((o) => (
            <OptionButton
              key={o.value}
              label={o.label}
              selected={minutes === o.value}
              onClick={() => setMinutes(o.value)}
            />
          ))}

        {step === 2 &&
          OBSTACLE_OPTIONS.map((o) => (
            <OptionButton
              key={o.value}
              label={o.label}
              selected={obstacle === o.value}
              onClick={() => setObstacle(o.value)}
            />
          ))}
      </div>

      <div className="pt-6">
        <Button fullWidth onClick={handleNext} disabled={!canNext}>
          {step < 2 ? "다음" : "거의 다 왔어요"}
          <ArrowRight size={18} />
        </Button>
      </div>
    </div>
  );
}
