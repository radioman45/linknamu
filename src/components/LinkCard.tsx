import type { LinkItem } from "@/data/profile";
import LinkIcon from "./LinkIcon";

// 링크 카드 한 장: 누르면 새 탭으로 열린다
// 올리면 살짝 들리고(그림자 커짐), 누르면 그림자 자리로 꾹 눌린다
// (클릭 수 집계는 다음 단계에서 이 카드에 붙인다)
export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-full items-center gap-4 rounded-2xl border-[3px] border-ink bg-accent px-4 py-3.5 text-on-accent shadow-brutal transition-[translate,box-shadow] duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg active:translate-x-[5px] active:translate-y-[5px] active:shadow-none focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-ink"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-on-accent text-accent">
        <LinkIcon name={link.icon} />
      </span>
      <span className="flex-1 font-display text-lg font-extrabold">{link.title}</span>
      <svg
        viewBox="0 0 24 24"
        className="size-6 shrink-0 transition-transform duration-150 group-hover:rotate-45"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    </a>
  );
}
