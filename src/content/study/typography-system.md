---
title: iA 스타일 타이포그래피와 마크다운 조판 확인
date: 2026-12-26
description: 제목, 본문, 인용구, 코드 블록, 표가 CSS 토큰만으로 자동 조판되는 규칙을 정리한 샘플 글입니다.
thumbnail: /images/sample-study.svg
---

타이포그래피 규칙을 CSS 토큰으로 고정해 두면, 글을 쓸 때는 내용에만 집중할 수 있다. 이 글은 각 마크다운 요소가 실제로 어떻게 보이는지 확인하기 위한 샘플이다.

## 줄 길이와 여백

한 줄이 너무 길면 눈이 다음 줄을 찾기 어렵고, 너무 짧으면 시선이 자주 끊긴다. 본문 최대 너비를 `65ch`로 제한하고 한글 단어 중간이 끊기지 않도록 `word-break: keep-all`을 적용했다.

> 좋은 타이포그래피는 독자가 디자인을 의식하지 않고 문장의 의미만 자연스럽게 따라가게 만든다.

## 코드 블록

인라인 코드 `pnpm build`와 코드 블록에는 `iA Writer Mono`가 적용된다.

```ts
export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}
```

## 표와 구분선

| 항목 | 설정값 | 의도 |
| --- | --- | --- |
| 본문 너비 | `65ch` | 시선 이탈 방지 |
| 행간 | `1.88` | 한글 명조 가독성 확보 |
| 폰트 | `iA Writer Quattro` + `Noto Serif KR` | 차분한 에디터 & 책 톤 |

---

이 샘플 파일은 첫 공부 기록을 작성할 때 지우거나 덮어쓰면 된다.
