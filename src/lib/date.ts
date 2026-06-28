// 날짜 관련 순수 함수 모음입니다. 로컬 시간 기준으로 동작합니다.

/** YYYY-MM-DD 형식의 로컬 날짜 문자열을 반환합니다. */
export function toDateKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** 자정 기준으로 두 날짜 사이의 일수 차이를 구합니다. */
function diffDays(from: Date, to: Date): number {
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
}

/** 시작일로부터 오늘이 90일 중 며칠째인지(1부터 시작) 반환합니다. */
export function dayNumber(startedAt: string, now: Date = new Date()): number {
  const start = new Date(startedAt);
  const n = diffDays(start, now) + 1;
  return Math.min(Math.max(n, 1), 90);
}

/** 이번 주(월요일 시작)의 시작·끝 날짜키를 반환합니다. */
export function currentWeekRange(now: Date = new Date()): {
  start: string;
  end: string;
} {
  const day = now.getDay(); // 0(일)~6(토)
  const mondayOffset = (day + 6) % 7; // 월요일까지 거슬러 갈 일수
  const monday = new Date(now);
  monday.setDate(now.getDate() - mondayOffset);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return { start: toDateKey(monday), end: toDateKey(sunday) };
}

/** 날짜키가 이번 주 범위에 포함되는지 확인합니다. */
export function isInCurrentWeek(dateKey: string, now: Date = new Date()): boolean {
  const { start, end } = currentWeekRange(now);
  return dateKey >= start && dateKey <= end;
}
