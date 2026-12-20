import type { LinkItem } from "@/data/profile";
import LinkIcon from "./LinkIcon";

// 링크 카드 한 장: 누르면 새 탭으로 열린다
// (클릭 수 집계는 다음 단계에서 이 카드에 붙인다)
export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-full items-center gap-3 rounded-2xl border border-stone-200 bg-white px-5 py-4 text-stone-800 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:border-emerald-400"
    >
      <span className="text-stone-500 transition group-hover:text-emerald-600 dark:text-stone-400 dark:group-hover:text-emerald-400">
        <LinkIcon name={link.icon} />
      </span>
      <span className="flex-1 text-center font-semibold">{link.title}</span>
      {/* 왼쪽 아이콘과 폭을 맞춰 제목이 정가운데 오게 하는 빈 자리 */}
      <span className="size-5 shrink-0" aria-hidden="true" />
    </a>
  );
}
