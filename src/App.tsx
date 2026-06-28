import { useState } from "react";
import AppShell from "./components/AppShell";
import BottomNav, { type Tab } from "./components/BottomNav";
import DevTools from "./components/DevTools";
import ResetSheet from "./components/ResetSheet";
import Onboarding from "./pages/Onboarding";
import FutureSelf from "./pages/FutureSelf";
import Today from "./pages/Today";
import WeeklyEvidence from "./pages/WeeklyEvidence";
import { useAppData } from "./hooks/useAppData";
import type { UserProfile } from "./types";

export default function App() {
  const app = useAppData();
  const [tab, setTab] = useState<Tab>("today");
  const [resetOpen, setResetOpen] = useState(false);

  // 온보딩 완료 후, 시작 전에 잠시 들고 있는 프로필 초안
  const [draft, setDraft] = useState<Omit<UserProfile, "startedAt"> | null>(
    null,
  );

  // 첫 로딩 중에는 빈 배경만 보여줍니다(깜빡임 방지).
  if (!app.loaded) {
    return <AppShell>{null}</AppShell>;
  }

  // 1) 프로필이 없으면 온보딩 → 90일의 나(시작 전)
  if (!app.profile) {
    if (!draft) {
      return (
        <AppShell>
          <DevTools onLoadDemo={app.loadDemo} onReset={app.resetAll} />
          <Onboarding onComplete={setDraft} />
        </AppShell>
      );
    }
    return (
      <AppShell>
        <DevTools onLoadDemo={app.loadDemo} onReset={app.resetAll} />
        <FutureSelf
          mode="intro"
          goalType={draft.goalType}
          customGoal={draft.customGoal}
          availableMinutes={draft.availableMinutes}
          futureSelfStatement={draft.futureSelfStatement}
          commitmentStatement={draft.commitmentStatement}
          onStart={(s) => {
            app.startJourney({ ...draft, ...s });
            setDraft(null);
            setTab("today");
          }}
        />
      </AppShell>
    );
  }

  // 2) 시작한 사용자 — 탭으로 이동
  const { profile } = app;
  return (
    <AppShell>
      <DevTools onLoadDemo={app.loadDemo} onReset={app.resetAll} />

      {tab === "today" && (
        <Today
          profile={profile}
          action={app.todayAction}
          weeklyCount={app.weeklyCount}
          onComplete={app.completeToday}
          onOpenReset={() => setResetOpen(true)}
        />
      )}

      {tab === "weekly" && (
        <WeeklyEvidence
          profile={profile}
          weeklyEvidence={app.weeklyEvidence}
          weeklyCount={app.weeklyCount}
        />
      )}

      {tab === "future" && (
        <FutureSelf
          mode="review"
          goalType={profile.goalType}
          customGoal={profile.customGoal}
          availableMinutes={profile.availableMinutes}
          futureSelfStatement={profile.futureSelfStatement}
          commitmentStatement={profile.commitmentStatement}
          onSave={app.updateStatements}
        />
      )}

      <BottomNav active={tab} onChange={setTab} />

      <ResetSheet
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        action={app.todayAction}
        canReduce={app.canReduce}
        onChoose={app.applyReset}
        onReduce={app.reduceToday}
      />
    </AppShell>
  );
}
