import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image: string;
};

// 와이어프레임 위쪽: 원형 프로필 사진 → 이름 → 한 줄 소개
export default function Profile({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={128}
        height={128}
        priority
        className="size-32 rounded-full border-[3px] border-ink bg-accent object-cover shadow-brutal-lg"
      />
      <h1 className="mt-8 font-display text-[32px] font-extrabold leading-none tracking-tight">
        {name}
      </h1>
      <p className="mt-4 max-w-[30ch] break-keep text-balance text-[15px] font-medium leading-relaxed text-ink/70">
        {bio}
      </p>
    </header>
  );
}
