---
name: publish
description: >-
  Builds, validates, commits, and pushes changes for this Astro blog to the main
  branch for GitHub Pages deployment. Use when the user asks to publish, push,
  deploy, or upload blog edits (e.g., "publish", "푸시해", "배포해", "올려줘",
  "발행해").
---

# Publish Blog Changes

Follow this workflow to safely verify, commit, and push blog updates to `origin main`.

## Steps

1. **Inspect working tree changes**
   Run `git status --short` and `git diff` to see all modified and untracked files.
   - If the user mentioned a specific file or page (e.g., `about`, `memo`, `study`, `book`) and it shows no changes, stop and inform the user that the file may not be saved yet.
   - Exclude unrelated or unfinished draft/placeholder files (for example, posts still containing placeholder text like `제목을 입력하세요` or `draft: true` templates unless explicitly requested).

2. **Verify the Astro build**
   Run `pnpm build` before committing to ensure Markdown frontmatter matches `src/content.config.ts` and all static routes build cleanly.
   - If the build fails, report or fix the error before committing.

3. **Stage and commit intended files only**
   Stage only the target files with `git add <files>` (avoid blind `git add .` when unrelated WIP files exist).
   Commit using Conventional Commits matching the repository history:
   - `docs: ...` for content updates (`about.md`, posts, section descriptions)
   - `style: ...` / `feat: ...` / `fix: ...` for CSS, layout, or functional changes

4. **Push to `origin main`**
   Run `git push origin main` to trigger GitHub Pages deployment.

5. **Report result**
   Summarize concisely:
   - Commit hash and message
   - Pushed files
   - Any unstaged/excluded WIP files, if applicable
