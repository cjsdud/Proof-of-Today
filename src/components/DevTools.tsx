import { useState } from "react";
import { FlaskConical, X } from "lucide-react";

/**
 * 개발 환경에서만 보이는 도구입니다.
 * 데모 데이터를 불러오거나 전체 데이터를 초기화할 수 있습니다.
 */
export default function DevTools({
  onLoadDemo,
  onReset,
}: {
  onLoadDemo: () => void;
  onReset: () => void;
}) {
  const [open, setOpen] = useState(false);

  if (!import.meta.env.DEV) return null;

  return (
    <div className="absolute right-3 top-3 z-20">
      {open ? (
        <div className="w-44 rounded-card border border-ink/10 bg-white p-2 shadow-soft">
          <div className="mb-1 flex items-center justify-between px-1">
            <span className="text-[11px] font-semibold text-muted">개발 도구</span>
            <button onClick={() => setOpen(false)} aria-label="닫기">
              <X size={14} className="text-muted" />
            </button>
          </div>
          <button
            onClick={onLoadDemo}
            className="w-full rounded-lg px-2 py-2 text-left text-[13px] text-ink hover:bg-ink/[0.04]"
          >
            데모 데이터 불러오기
          </button>
          <button
            onClick={onReset}
            className="w-full rounded-lg px-2 py-2 text-left text-[13px] text-ink hover:bg-ink/[0.04]"
          >
            전체 초기화
          </button>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-muted shadow-soft ring-1 ring-ink/5"
          aria-label="개발 도구 열기"
        >
          <FlaskConical size={16} />
        </button>
      )}
    </div>
  );
}
