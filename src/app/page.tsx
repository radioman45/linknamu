import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";
import { profile, links } from "@/data/profile";

export default function Home() {
  return (
    <div className="dot-grid min-h-dvh text-ink transition-colors">
      <div className="fixed right-4 top-4 z-10">
        <ThemeToggle />
      </div>

      {/* 모바일 우선: 휴대폰 폭 기준 한 기둥, 큰 화면에서도 가운데 좁게 */}
      <main className="mx-auto flex min-h-dvh w-full max-w-[420px] flex-col justify-center px-6 py-24">
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />

        <ul className="mt-12 flex w-full flex-col gap-5">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>

        <footer className="mt-16 flex justify-center">
          <span className="-rotate-2 rounded-md border-2 border-ink bg-paper px-2.5 py-1 font-display text-xs font-extrabold tracking-wide shadow-brutal-sm">
            링크나무
          </span>
        </footer>
      </main>
    </div>
  );
}
