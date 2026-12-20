"use client";

// 다크모드 전환 버튼
// - 화면 색은 <html data-theme="..."> 값으로 정해진다
// - 고른 값은 브라우저 저장 공간(localStorage)에 남겨, 새로고침해도 유지된다
// - 아이콘은 CSS(dark:)로 바꿔 보여주므로, 처음 화면과 어긋날 일이 없다
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // 저장 공간을 못 쓰는 환경이면 이번 방문에만 적용
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="밝은 화면 / 어두운 화면 전환"
      className="grid size-11 place-items-center rounded-xl border-[3px] border-ink bg-paper text-ink shadow-brutal-sm transition-[translate,box-shadow] duration-150 hover:bg-accent hover:text-on-accent active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
    >
      {/* 밝은 화면일 때: 달 아이콘 (누르면 어둡게) */}
      <svg viewBox="0 0 24 24" className="size-5 dark:hidden" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
      {/* 어두운 화면일 때: 해 아이콘 (누르면 밝게) */}
      <svg viewBox="0 0 24 24" className="hidden size-5 dark:block" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
