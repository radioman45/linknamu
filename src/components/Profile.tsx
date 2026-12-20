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
        width={112}
        height={112}
        priority
        className="size-28 rounded-full object-cover ring-4 ring-white shadow-lg shadow-emerald-900/10 dark:ring-stone-800"
      />
      <h1 className="mt-5 text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
        {name}
      </h1>
      <p className="mt-1.5 text-[15px] break-keep text-balance text-stone-500 dark:text-stone-400">{bio}</p>
    </header>
  );
}
