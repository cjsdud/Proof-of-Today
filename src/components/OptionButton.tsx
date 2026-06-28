import type { ReactNode } from "react";
import { Check } from "lucide-react";

type Props = {
  label: ReactNode;
  selected?: boolean;
  onClick?: () => void;
};

/** 온보딩·리셋 화면에서 쓰는 선택지 버튼입니다. */
export default function OptionButton({ label, selected, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex w-full items-center justify-between gap-3 min-h-[44px] rounded-card border px-4 py-3 text-left text-[15px] transition-colors duration-150 ${
        selected
          ? "border-ink bg-ink text-white"
          : "border-ink/10 bg-white text-ink hover:bg-ink/[0.03]"
      }`}
    >
      <span className="leading-snug">{label}</span>
      {selected && <Check size={18} className="shrink-0 text-leaf" />}
    </button>
  );
}
