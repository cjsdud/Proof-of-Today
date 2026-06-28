import { CalendarCheck, Sun, UserRound } from "lucide-react";

export type Tab = "today" | "weekly" | "future";

const TABS: { key: Tab; label: string; Icon: typeof Sun }[] = [
  { key: "today", label: "오늘", Icon: Sun },
  { key: "weekly", label: "이번 주", Icon: CalendarCheck },
  { key: "future", label: "90일의 나", Icon: UserRound },
];

export default function BottomNav({
  active,
  onChange,
}: {
  active: Tab;
  onChange: (t: Tab) => void;
}) {
  return (
    <nav className="sticky bottom-0 z-10 mt-auto border-t border-ink/[0.06] bg-canvas/95 px-3 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 backdrop-blur">
      <ul className="flex items-stretch justify-around">
        {TABS.map(({ key, label, Icon }) => {
          const on = active === key;
          return (
            <li key={key} className="flex-1">
              <button
                type="button"
                onClick={() => onChange(key)}
                className={`flex min-h-[44px] w-full flex-col items-center justify-center gap-1 rounded-card py-1 text-[11px] font-medium transition-colors ${
                  on ? "text-ink" : "text-muted"
                }`}
                aria-current={on ? "page" : undefined}
              >
                <Icon size={22} strokeWidth={on ? 2.4 : 1.8} />
                <span>{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
