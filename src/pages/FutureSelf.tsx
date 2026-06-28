import { useState } from "react";
import { Pencil, Sparkles } from "lucide-react";
import Button from "../components/Button";
import { goalTitle } from "../lib/futureSelf";
import type { AvailableMinutes, GoalType } from "../types";

type Statements = {
  futureSelfStatement: string;
  commitmentStatement: string;
};

type Props = {
  mode: "intro" | "review";
  goalType: GoalType;
  customGoal?: string;
  availableMinutes: AvailableMinutes;
  futureSelfStatement: string;
  commitmentStatement: string;
  onStart?: (s: Statements) => void;
  onSave?: (s: Statements) => void;
};

function Field({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-muted">
        {label}
        <Pencil size={12} />
      </span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="w-full resize-none rounded-card border border-ink/10 bg-white px-4 py-3 text-[16px] leading-relaxed text-ink outline-none focus:border-ink"
      />
    </label>
  );
}

export default function FutureSelf({
  mode,
  goalType,
  customGoal,
  availableMinutes,
  futureSelfStatement,
  commitmentStatement,
  onStart,
  onSave,
}: Props) {
  const [future, setFuture] = useState(futureSelfStatement);
  const [commitment, setCommitment] = useState(commitmentStatement);

  const statements: Statements = {
    futureSelfStatement: future.trim(),
    commitmentStatement: commitment.trim(),
  };

  return (
    <div className="flex flex-1 flex-col px-5 pb-8 pt-[max(20px,env(safe-area-inset-top))]">
      <div className="pt-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/[0.06] px-3 py-1 text-[12px] font-medium text-ink">
          <Sparkles size={13} className="text-ink" />
          90일의 나
        </span>
      </div>

      {/* 정체성 카드 */}
      <div className="mt-5 rounded-card bg-ink px-5 py-7 text-white shadow-soft">
        <p className="text-[13px] text-leaf">나의 기준 문장</p>
        <p className="mt-2 whitespace-pre-line text-[20px] font-semibold leading-relaxed">
          {future || "나는 작은 실행을 멈추지 않는 사람이다."}
        </p>
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <span className="text-[12px] font-semibold uppercase tracking-wide text-muted">
            90일 목표
          </span>
          <p className="mt-1.5 text-[17px] font-semibold text-ink">
            {goalTitle(goalType, customGoal)}
          </p>
          <p className="mt-1 text-[13px] text-muted">
            하루 {availableMinutes}분, 가능한 만큼.
          </p>
        </div>

        <Field
          label="나의 기준 문장"
          value={future}
          onChange={setFuture}
          rows={3}
        />
        <Field
          label="현실적인 약속"
          value={commitment}
          onChange={setCommitment}
          rows={2}
        />
      </div>

      <div className="mt-auto pt-8">
        {mode === "intro" ? (
          <Button fullWidth onClick={() => onStart?.(statements)}>
            이 90일 시작하기
          </Button>
        ) : (
          <Button
            variant="secondary"
            fullWidth
            onClick={() => onSave?.(statements)}
          >
            문장 저장하기
          </Button>
        )}
      </div>
    </div>
  );
}
