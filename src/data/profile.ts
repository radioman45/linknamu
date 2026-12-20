// 링크나무에 보이는 내용은 이 파일 하나만 고치면 된다.
// (지금은 책 예시 내용. 내 정보로 바꿀 때 이 파일만 수정)

export type LinkIcon = "github" | "blog" | "youtube";

export type LinkItem = {
  id: string; // 클릭 수를 셀 때 링크를 구분하는 이름표 (영문, 겹치지 않게)
  title: string;
  url: string;
  icon: LinkIcon;
};

export const profile = {
  name: "Allen Lee",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg", // public 폴더 안의 사진. 실제 사진은 public/에 넣고 이름만 바꾸면 된다
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com", icon: "github" },
  { id: "blog", title: "블로그", url: "https://blog.naver.com", icon: "blog" },
  { id: "youtube", title: "유튜브", url: "https://www.youtube.com", icon: "youtube" },
];
