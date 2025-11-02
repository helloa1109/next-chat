"use client";

interface MainContentProps {
  activeTab: string;
}

export function MainContent({ activeTab }: MainContentProps) {
  return (
    <main className="flex-1 p-8 text-zinc-100">
      {activeTab === "임시1" && (
        <div>
          <h1 className="text-2xl font-bold mb-4">임시1의 내용</h1>
          <p>이곳은 임시1 탭의 내용입니다.</p>
        </div>
      )}

      {activeTab === "임시2" && (
        <div>
          <h1 className="text-2xl font-bold mb-4">임시2의 내용</h1>
          <p>이곳은 임시2 탭의 내용입니다.</p>
        </div>
      )}
    </main>
  );
}
