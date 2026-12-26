# 싱슝생슝 (silverttthin.github.io)

iA 스타일의 방해 요소 제거(Distraction-free) 레이아웃과 타이포그래피 시스템을 적용한 Astro 개인 블로그입니다.

## 글 쓰는 방법

해당 섹션 폴더에 `.md` 파일을 추가하고 `main` 브랜치로 푸시하면 GitHub Pages에 자동 배포됩니다.

| 섹션 | 폴더 위치 |
| --- | --- |
| memo (자유주제) | `src/content/memo/` |
| study (공부 기록) | `src/content/study/` |
| book (독서 기록) | `src/content/book/` |
| 홈 소개글 (About) | `src/content/about.md` |

### 마크다운 파일 예시

```markdown
---
title: 글 제목
date: 2026-12-26
description: 목록에 표시되는 부제 설명 (선택)
thumbnail: /images/my-thumb.png # public/images/에 넣은 썸네일 경로 (선택)
draft: false
---

본문 내용을 마크다운으로 작성합니다.
```

> `draft: true`로 설정하면 배포 시 목록과 페이지에서 제외됩니다.

## 로컬 실행

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # 정적 빌드 검증
```
