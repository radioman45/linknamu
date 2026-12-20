import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";
import { profile, links } from "@/data/profile";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-stone-100 transition-colors dark:from-stone-900 dark:to-stone-950">
      <div className="fixed right-4 top-4 z-10">
        <ThemeToggle />
      </div>

      {/* 모바일 우선: 기본은 휴대폰 폭, 넓은 화면에서도 가운데 좁은 기둥 유지 */}
      <main className="mx-auto flex w-full max-w-md flex-col items-center px-6 pb-16 pt-20">
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />

        <ul className="mt-10 flex w-full flex-col gap-3">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>

        <footer className="mt-14 text-xs text-stone-400 dark:text-stone-500">링크나무</footer>
      </main>
    </div>
  );
}
