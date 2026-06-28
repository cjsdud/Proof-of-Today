import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import BottomSheet from "./BottomSheet";
import OptionButton from "./OptionButton";
import Button from "./Button";
import { RESET_OPTIONS } from "../data/onboardingOptions";
import type { DailyAction, ResetReason } from "../types";

type Props = {
  open: boolean;
  onClose: () => void;
  action: DailyAction | null;
  canReduce: boolean;
  onChoose: (reason: ResetReason) => void;
  onReduce: () => void;
};

/** "오늘은 어려워요" 바텀시트. 이유를 고르면 더 작은 행동을 제안합니다. */
export default function ResetSheet({
  open,
  onClose,
  action,
  canReduce,
  onChoose,
  onReduce,
}: Props) {
  const [step, setStep] = useState<"choose" | "preview">("choose");

  // 시트가 닫힐 때 단계를 초기화합니다.
  useEffect(() => {
    if (!open) setStep("choose");
  }, [open]);

  const handleChoose = (reason: ResetReason) => {
    onChoose(reason);
    setStep("preview");
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={step === "choose" ? "오늘은 무엇이 어려웠나요?" : "그럼 오늘은 이렇게 줄일게요"}
    >
      {step === "choose" ? (
        <div className="space-y-2.5">
          <p className="mb-3 text-[14px] leading-relaxed text-muted">
            괜찮아요. 멈추지 않는 게 더 중요하니까요.
          </p>
          {RESET_OPTIONS.map((o) => (
            <OptionButton
              key={o.value}
              label={o.label}
              onClick={() => handleChoose(o.value)}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-5">
          <div className="rounded-card border border-ink/10 bg-white p-4">
            <p className="text-[16px] font-semibold leading-snug text-ink">
              {action?.title}
            </p>
            {action?.description && (
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                {action.description}
              </p>
            )}
            <p className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-muted">
              <Clock size={14} />
              예상 시간 {action?.estimatedMinutes}분
            </p>
          </div>

          <div className="space-y-2.5">
            <Button variant="primary" fullWidth onClick={onClose}>
              이걸로 할게요
            </Button>
            <Button
              variant="secondary"
              fullWidth
              onClick={onReduce}
              disabled={!canReduce}
            >
              조금 더 줄여주세요
            </Button>
          </div>
        </div>
      )}
    </BottomSheet>
  );
}
