import type { ReactNode } from "react";

/**
 * 모바일 앱 화면을 감싸는 껍데기입니다.
 * - 모바일: 화면을 가득 채웁니다.
 * - 데스크톱: 390px 폭의 앱 화면을 중앙에 자연스럽게 배치합니다.
 */
export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full bg-gradient-to-b from-[#101b2c] to-[#1b2c45] sm:flex sm:items-center sm:justify-center sm:py-8">
      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-app flex-col bg-canvas sm:min-h-[780px] sm:rounded-[28px] sm:shadow-soft sm:ring-1 sm:ring-black/5">
        {children}
      </div>
    </div>
  );
}
