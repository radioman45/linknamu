// 링크나무에 보이는 내용은 이 파일 하나만 고치면 된다.
// (블로그·유튜브 등은 생기면 links 에 한 줄씩 추가: icon 은 github | blog | youtube)

export type LinkIcon = "github" | "blog" | "youtube";

export type LinkItem = {
  id: string; // 클릭 수를 셀 때 링크를 구분하는 이름표 (영문, 겹치지 않게)
  title: string;
  url: string;
  icon: LinkIcon;
};

export const profile = {
  name: "이영환",
  bio: "홍보 12년, HR 6년차 — AI 에이전트로 일하는 방식을 바꾸는 비개발자",
  image: "/profile.jpg", // public 폴더 안의 사진 (정사각형으로 잘라 둔 것)
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/radioman45", icon: "github" },
];
