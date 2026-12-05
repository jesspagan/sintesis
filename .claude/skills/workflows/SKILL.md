---
name: workflows
description: Write, review or fix GitHub Actions workflows, especially claude-code-action bots and jobs triggered by Copilot reviews. Use before editing .github/workflows/, or when a bot run is skipped, rejected or stuck at action_required.
---

These are lessons from leafy's workflow PRs (#17–#21). Each one cost a review round. Keep them in mind for the whole task. [reference.md](reference.md) has the symptom, the fix and the evidence for each lesson. Read an entry only when you need it. For first-time bot setup, see the `github-app-bot` skill.

## Before editing

- `pull_request_review` and `pull_request_review_comment` runs use the PR's own copy of the workflow, so a workflow PR can test itself. Never write "testable only after merge".
- The leafy app has no `workflows` permission. Workflow edits are made by a person or local Claude on a branch. A `/steward` watch refuses `.github/` edits, so make them in a normal turn.

## Copilot facts

- Copilot's login differs by surface:
  - event payload `review.user.login`: `Copilot`. Gate on this, not on the REST reviews list's `copilot-pull-request-reviewer[bot]`
  - GraphQL author: `copilot-pull-request-reviewer`
  - REST inline comment user: `Copilot`
  - **Actions `github.actor`: `Copilot`**
- claude-code-action checks the actor, so a Copilot-triggered job needs `allowed_bots: "Copilot"`.
- Copilot-triggered runs stop at `action_required` until the owner approves them in the Actions tab, or turns off the repository setting that requires approval.
- The ruleset sets `review_on_push: true`, so every push gets a fresh Copilot review. Automation that pushes needs two things:
  - a round cap
  - a plain `gh` pre-check that skips the run before Claude starts when nothing is open

## Job design

- **Gate:**
  - For owner-triggered jobs, check `github.actor`.
  - For bot-triggered jobs, check the PR author, because the actor is the bot.
  - On events that carry a full `pull_request` payload (`pull_request*`, `pull_request_review*`), require `pull_request.head.repo.full_name == github.repository`, because fork PRs get no secrets. `issues` and `issue_comment` have no such payload, so never apply this check to them unconditionally.
- **Concurrency:** GitHub keeps one pending job per group, and a newer job replaces it.
  - Put `concurrency` at job level, so events the `if:` rejects never queue.
  - Never share a group between a job a person requests and an automatic one.
  - Jobs in separate groups can run at the same time, so automatic pushes must run `git pull --rebase` first.
- **Checkout:** on review events, checkout's default ref is the detached merge ref. To push, use `ref: ${{ github.event.pull_request.head.ref }}`.
- **Runtime config** (persona, instructions): read it from the default branch with `git show origin/<default>:path` and `fetch-depth: 0`. An older PR branch won't have a newly added file.
- **GraphQL lists:**
  - `--paginate` needs a `$endCursor` variable and `pageInfo{hasNextPage endCursor}`.
  - `--jq` runs once per page, so sum the per-page counts with `awk`.
- **Prompt files:** concatenate them into one file for a single `--append-system-prompt-file`. Whether the flag can be repeated hasn't been checked.
- **Tracking comment:** claude-code-action hardcodes "Claude" in it, so keep the rename step. Automation mode (`prompt:`) posts no tracking comment.

## Shipping a workflow PR

- Explain each trade-off in a code comment next to it, such as why two jobs use separate concurrency groups. If you don't, Copilot objects to the other side of the trade-off in the next round.
- Batch all open comments into one commit. Then reply in each thread and resolve the ones you fixed.
- Before every push, run `gh pr view N --json state`. If the PR has merged, cherry-pick the fix onto a new `fix/` branch from `origin/main` and open a new PR.
- After about 3 Copilot rounds on the same trade-off, stop and hand it to the owner.
