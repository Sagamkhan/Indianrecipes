# Recovery inventory — unfinished / unpushed work

**Date:** 2026-12-09 · **Base:** `origin/main` @ `00d3f46` (Merge PR #13)
**Working branch:** `feature/zaayka-complete-fixes` (created from `origin/main` for this run)
**Method (Part A1):** `git status`, `git diff`, `git diff --staged`, `git status --porcelain`,
`git ls-files --others --exclude-standard`, `git stash list`, `git branch -vv`, `git branch -r`,
`git fetch --all --prune`, `git log --branches --not --remotes --oneline`, `git worktree list`,
scratch scan (`/tmp-*`, `scratch`, `draft`, `*.bak`, `*.orig`, `*~`).

## Summary counts

| Category | Count |
|---|---|
| Uncommitted changes (unstaged or staged) | 0 |
| Stashes | 0 |
| Unpushed commits (local branches not on any remote) | 0 |
| Untracked non-ignored files | 0 |
| Worktrees besides the main checkout | 0 |
| Items to cherry-pick / apply onto the working branch | 0 (everything kept is already merged into base) |
| Unknown items | 0 |

## Inventory rows

| Location | Type | Files touched | What it does | Status | Keep or discard |
|---|---|---|---|---|---|
| Working tree (`main` @ `00d3f46`) | uncommitted | — | `git status` clean; `git diff` and `git diff --staged` empty | Complete | n/a — nothing to carry |
| Stashes | stash | — | `git stash list` empty | Complete | n/a |
| `feature/unique-recipe-images` (local + `origin/`) | branch (merged, pushed) | 40 files (PR #1) | Tasks A–G: image dedupe/placeholders, single time source, unverified-rating removal, fabricated-content removal | Complete — merged via PR #1 | Keep on remote; already in base. Not deleted (ground rule 2) |
| `feature/image-dedupe-audit` (local + `origin/`) | branch (merged, pushed) | 5 files (PR #2) | Report-only image-hash audit (`scripts/audit-images.mjs`, `reports/image-hashes.csv`) | Complete — merged via PR #2 | Keep on remote; already in base |
| `feature/remove-seeded-ratings` (local + `origin/`) | branch (merged, pushed) | 3 files (PR #4) | Deletes seeded `rating`/`reviews_count` from recipe data + guard | Complete — merged via PR #4 | Keep on remote; already in base |
| `feature/authorpage-claim-cleanup` (local + `origin/`) | branch (merged, pushed) | 7 files (PR #5) | Removes unverifiable 4-stage testing claims (Author/Legal/prerender, EN+HI) + guard | Complete — merged via PR #5 | Keep on remote; already in base |
| `feature/admin-real-counts` (local + `origin/`) | branch (merged, pushed) | 3 files (PR #6) | Admin user counts computed from the real list; fabricated 12,458 totals removed | Complete — merged via PR #6 | Keep on remote; already in base |
| `feature/dashboard-history-wiring` (local + `origin/`) | branch (merged, pushed) | 2 files (PR #7) | Dashboard calendar/activity wired to real localStorage history | Complete — merged via PR #7 | Keep on remote; already in base |
| `feature/festival-tag-alignment` (local + `origin/`) | branch (merged, pushed) | 5 files (PR #8) | Festival tags aligned + homepage card replacements + `check-festival` guard | Complete — merged via PR #8 | Keep on remote; already in base |
| `feature/festival-calendar-cards` (local + `origin/`) | branch (merged, pushed) | 3 files (PR #9) | Broken calendar card slugs (`mutton-biryani`, `seviyan-kheer`) resolved | Complete — merged via PR #9 | Keep on remote; already in base |
| `feature/photo-briefs` (local + `origin/`) | branch (merged, pushed) | 5 files (PR #10) | Generated photo work list for 43 placeholder recipes + file-existence guard | Complete — merged via PR #10 | Keep on remote; already in base |
| `feature/owner-actions-pack` (local + `origin/`) | branch (merged, pushed) | 2 files (PR #11) | Consolidated owner-blocked items with exact asks (`docs/owner-actions.md`) | Complete — merged via PR #11 | Keep on remote; already in base |
| `feature/seo-essentials-port` (local + `origin/`) | branch (merged, pushed) | 13 files (PR #12) | Ports PR #3 essentials (check-meta/check-policy, homepage copy, jump bar, footer links) onto merged main | Complete — merged via PR #12 | Keep on remote; already in base |
| `feature/lighthouse-env-note` (local + `origin/`) | branch (merged, pushed) | 2 files (PR #13) | Records verified Lighthouse attempt (cannot run in this aarch64/Android env) | Complete — merged via PR #13 | Keep on remote; already in base |
| `feature/seo-ux-overhaul` (local + `origin/`) | branch (closed PR #3, not merged) | 39 files (PR #3, closed unmerged) | Earlier SEO/UX overhaul on a pre-trust-fix tree, incl. an extra `masoor-dal-tadka` recipe with a stock photo + seeded rating. Essentials were ported to main via PR #12; the branch itself was closed as superseded with an explanatory comment | Partial (superseded) | **Do not cherry-pick.** Branch kept on remote untouched (ground rule 2). Nothing from it is applied in this run |
| `.env` (repo root) | untracked (ignored) | — | Local environment file (gitignored via `git check-ignore`). Values not read or copied | Unknown (intentionally not inspected) | Discard from final work — never committed (ground rule 5) |
| `dist/` | untracked (ignored) | generated build output | Last local build artifacts (224 prerendered pages). Gitignored; 0 tracked files under `dist/` | Complete (generated) | Discard from final work — regenerated by `npm run build` |
| `reports/audit-images-cache/` | untracked (ignored) | downloaded image cache | SHA-256 audit download cache (see `reports/image-audit.md` Reproduce). Gitignored; regenerated by `npm run audit:images` | Complete (generated cache) | Discard from final work — regenerable, not committed |

## Recovery plan

1. Nothing needs cherry-picking or stash application: every completed item above is already
   merged into `origin/main`, which is the base of `feature/zaayka-complete-fixes`.
2. `feature/seo-ux-overhaul` is **not** applied (see its row). No branch, stash, or commit from
   before this run is deleted, rewritten, or force-pushed.
3. Part B proceeds on `feature/zaayka-complete-fixes` starting from this inventory commit.
   Each B-item is verified in code/data first, then fixed or marked
   (Fixed / Already fixed / Not reproducible / Needs author input) with file:line evidence.
